import fs from "fs";
import path from "path";
import { deleteUploadedImage, isUploadedImage } from "@/lib/uploaded-images";

const FILE = path.join(process.cwd(), "content", "case-studies.json");

export interface CaseStudyCapture {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

/** Tout ce qui se modifie depuis le tableau de bord */
export interface CaseStudyFields {
  title: string;
  /** Résumé en une phrase, affiché dans la liste et utilisé pour le référencement */
  summary: string;
  /** Cadre du projet : équipe, école, année */
  context: string;
  /** Vide si l'étude n'a pas d'image dans la liste */
  image: string;
  imageAlt: string;
  tags: string[];
  source: string;
  website?: string;
  problem: string[];
  role: string[];
  choices: { title: string; text: string }[];
  difficulty: { title: string; problem: string; solution: string; result: string };
  /** Vraies captures du projet uniquement, jamais d'illustration */
  captures: CaseStudyCapture[];
}

export interface CaseStudy extends CaseStudyFields {
  slug: string;
}

export function readCaseStudies(): CaseStudy[] {
  return JSON.parse(fs.readFileSync(FILE, "utf-8"));
}

/** Va à la ligne après chaque phrase. À afficher avec la classe whitespace-pre-line. */
export function breakSentences(text: string): string {
  return text.replace(/([.!?…])[^\S\n]+(?=[A-ZÀ-ÖØ-Þ«0-9])/g, "$1\n");
}

const asText = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const asList = (value: unknown) => (Array.isArray(value) ? value.map(asText).filter(Boolean) : []);

/** Vérifie les données du formulaire. Renvoie un message si elles sont incomplètes. */
export function parseCaseStudyFields(body: any): CaseStudyFields | string {
  const website = asText(body?.website);
  const fields: CaseStudyFields = {
    title: asText(body?.title),
    summary: asText(body?.summary),
    context: asText(body?.context),
    image: asText(body?.image),
    imageAlt: asText(body?.image) && (asText(body?.imageAlt) || asText(body?.title)),
    tags: asList(body?.tags),
    source: asText(body?.source),
    ...(website && { website }),
    problem: asList(body?.problem),
    role: asList(body?.role),
    choices: (Array.isArray(body?.choices) ? body.choices : []).map((choice: any) => ({
      title: asText(choice?.title),
      text: asText(choice?.text),
    })),
    difficulty: {
      title: asText(body?.difficulty?.title),
      problem: asText(body?.difficulty?.problem),
      solution: asText(body?.difficulty?.solution),
      result: asText(body?.difficulty?.result),
    },
    captures: (Array.isArray(body?.captures) ? body.captures : []).map((capture: any) => ({
      src: asText(capture?.src),
      alt: asText(capture?.alt) || asText(capture?.caption),
      caption: asText(capture?.caption),
      width: Number(capture?.width),
      height: Number(capture?.height),
    })),
  };

  if (!fields.title || !fields.summary || !fields.context) {
    return "Le titre, le résumé et le contexte sont obligatoires.";
  }
  if (!fields.tags.length || !fields.problem.length || !fields.role.length) {
    return "Les technologies, le problème et votre rôle sont obligatoires.";
  }
  if (!fields.choices.length || fields.choices.some(({ title, text }) => !title || !text)) {
    return "Chaque choix technique doit avoir un titre et un texte.";
  }
  if (Object.values(fields.difficulty).some((text) => !text)) {
    return "Les quatre champs de la difficulté résolue sont obligatoires.";
  }
  if (fields.captures.some(({ caption }) => !caption)) {
    return "Chaque capture doit avoir une légende.";
  }
  if (fields.captures.some(({ width, height }) => !(width > 0 && height > 0))) {
    return "La taille d'une capture est invalide.";
  }
  if (!/^https?:\/\//.test(fields.source)) {
    return "Le lien du code source doit commencer par https://";
  }
  if (website && !/^(https?:\/\/|\/(?!\/))/.test(website)) {
    return "Le lien du site doit commencer par https:// ou par /";
  }
  return fields;
}

const imagesOf = ({ image, captures }: CaseStudyFields) =>
  [image, ...captures.map(({ src }) => src)].filter(Boolean);

/** L'adresse de la page (slug) ne change jamais. */
export function updateCaseStudy(
  slug: string,
  fields: CaseStudyFields
): "ok" | "not-found" | "unknown-image" {
  const studies = readCaseStudies();
  const index = studies.findIndex((study) => study.slug === slug);
  if (index === -1) return "not-found";

  const previousImages = imagesOf(studies[index]);
  if (imagesOf(fields).some((src) => !previousImages.includes(src) && !isUploadedImage(src))) {
    return "unknown-image";
  }
  studies[index] = { slug, ...fields };

  // Écrit à côté puis renomme : un échec laisse l'original intact
  const temporary = `${FILE}.tmp`;
  try {
    fs.writeFileSync(temporary, `${JSON.stringify(studies, null, 2)}\n`, "utf-8");
    fs.renameSync(temporary, FILE);
  } catch (error) {
    fs.rmSync(temporary, { force: true });
    throw error;
  }

  const usedImages = studies.flatMap(imagesOf);
  previousImages.filter((src) => !usedImages.includes(src)).forEach(deleteUploadedImage);
  return "ok";
}
