"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import type { CaseStudy } from "@/lib/case-studies";
import ImagePicker, { type PickedImage } from "./ImagePicker";

const inputClass =
  "mt-1 block w-full rounded-xl border border-neutral-300 bg-transparent px-3 py-2.5 text-base leading-relaxed focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 dark:border-neutral-700";

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  help?: string;
  /** Nombre de lignes : affiche une grande zone de texte */
  rows?: number;
  optional?: boolean;
}

function Field({ label, value, onChange, help, rows, optional }: FieldProps) {
  const id = useId();
  const props = {
    id,
    value,
    required: !optional,
    className: inputClass,
    "aria-describedby": help ? `${id}-help` : undefined,
  };
  return (
    <div className="mt-5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {optional && " (facultatif)"}
      </label>
      {rows ? (
        <textarea {...props} rows={rows} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...props} onChange={(e) => onChange(e.target.value)} />
      )}
      {help && (
        <p id={`${id}-help`} className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
          {help}
        </p>
      )}
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

type CaptureDraft = PickedImage & { alt: string; caption: string };

// Largeurs utiles à l'écran : au-delà, l'image est plus lourde sans être plus nette
const COVER_WIDTH = 880;
const CAPTURE_WIDTH = 1440;

const SESSION_EXPIRED =
  "Votre session a expiré. Reconnectez-vous dans un autre onglet, puis réessayez : votre texte est toujours ici.";

/** Erreur dont le message peut être affiché tel quel */
class SaveError extends Error {}

async function send(url: string, init: RequestInit) {
  let response: Response;
  try {
    response = await fetch(url, init);
  } catch {
    throw new SaveError("Le serveur est injoignable. Vérifiez votre connexion, puis réessayez.");
  }
  if (response.status === 401) throw new SaveError(SESSION_EXPIRED);
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new SaveError(body?.error ?? "Une erreur est survenue. Réessayez.");
  return body;
}

/** Envoie l'image si elle vient d'être choisie, sinon la renvoie telle quelle */
async function upload<T extends PickedImage>(image: T): Promise<T> {
  if (!image.file) return image;
  const { src } = await send("/api/admin/images", { method: "POST", body: image.file });
  return { ...image, src, file: undefined };
}

export default function EditCaseStudyForm({ study }: { study: CaseStudy }) {
  const [form, setForm] = useState({
    title: study.title,
    summary: study.summary,
    context: study.context,
    tags: study.tags.join(", "),
    source: study.source,
    website: study.website ?? "",
    problem: study.problem.join("\n"),
    role: study.role.join("\n"),
    choices: study.choices,
    difficulty: study.difficulty,
    cover: (study.image ? { src: study.image, width: 640, height: 360 } : null) as PickedImage | null,
    imageAlt: study.imageAlt,
    captures: study.captures as CaptureDraft[],
  });
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function update(changes: Partial<typeof form>) {
    setForm((current) => ({ ...current, ...changes }));
    setSaved(false);
  }

  const updateDifficulty = (changes: Partial<CaseStudy["difficulty"]>) =>
    update({ difficulty: { ...form.difficulty, ...changes } });

  const updateChoice = (index: number, changes: Partial<CaseStudy["choices"][number]>) =>
    update({
      choices: form.choices.map((choice, i) => (i === index ? { ...choice, ...changes } : choice)),
    });

  const updateCapture = (index: number, changes: Partial<CaptureDraft>) =>
    update({
      captures: form.captures.map((capture, i) => (i === index ? { ...capture, ...changes } : capture)),
    });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSaved(false);
    setPending(true);
    try {
      const cover = form.cover && (await upload(form.cover));
      const captures = await Promise.all(form.captures.map(upload));
      // Gardé même si la suite échoue, pour ne pas renvoyer les images au prochain essai
      setForm((current) => ({ ...current, cover, captures }));

      await send(`/api/admin/case-studies/${study.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          image: cover?.src ?? "",
          captures,
          tags: form.tags.split(","),
          problem: form.problem.split("\n"),
          role: form.role.split("\n"),
        }),
      });
      setSaved(true);
    } catch (e) {
      setError(e instanceof SaveError ? e.message : "Une erreur est survenue. Réessayez.");
    }
    setPending(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="text-neutral-600 dark:text-neutral-400">
        Sur le site, chaque phrase passe automatiquement à la ligne après le point.
      </p>

      <Group title="Présentation">
        <Field label="Titre" value={form.title} onChange={(title) => update({ title })} />
        <Field label="Résumé" value={form.summary} onChange={(summary) => update({ summary })} rows={2} />
        <Field label="Contexte" value={form.context} onChange={(context) => update({ context })} />
        <Field
          label="Technologies"
          value={form.tags}
          onChange={(tags) => update({ tags })}
          help="Séparées par des virgules"
        />
        <Field label="Lien du code source" value={form.source} onChange={(source) => update({ source })} />
        <Field label="Lien du site" value={form.website} onChange={(website) => update({ website })} optional />
      </Group>

      <Group title="Le problème">
        <Field
          label="Texte"
          value={form.problem}
          onChange={(problem) => update({ problem })}
          rows={6}
          help="Un paragraphe par ligne"
        />
      </Group>

      <Group title="Mon rôle">
        <Field
          label="Liste"
          value={form.role}
          onChange={(role) => update({ role })}
          rows={6}
          help="Un point par ligne"
        />
      </Group>

      <Group title="Les choix techniques">
        {form.choices.map((choice, index) => (
          <fieldset key={index} className="mt-6 border-l-2 border-neutral-200 pl-5 dark:border-neutral-800">
            <legend className="sr-only">Choix {index + 1}</legend>
            <Field
              label={`Choix ${index + 1}`}
              value={choice.title}
              onChange={(title) => updateChoice(index, { title })}
            />
            <Field label="Texte" value={choice.text} onChange={(text) => updateChoice(index, { text })} rows={3} />
            {form.choices.length > 1 && (
              <button
                type="button"
                onClick={() => update({ choices: form.choices.filter((_, i) => i !== index) })}
                className="py-2.5 text-sm font-medium text-red-700 hover:underline dark:text-red-400"
              >
                Retirer le choix {index + 1}
              </button>
            )}
          </fieldset>
        ))}
        <button
          type="button"
          onClick={() => update({ choices: [...form.choices, { title: "", text: "" }] })}
          className="mt-5 py-2.5 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
        >
          Ajouter un choix
        </button>
      </Group>

      <Group title="La difficulté résolue">
        <Field label="Titre" value={form.difficulty.title} onChange={(title) => updateDifficulty({ title })} />
        <Field
          label="Difficulté"
          value={form.difficulty.problem}
          onChange={(problem) => updateDifficulty({ problem })}
          rows={4}
        />
        <Field
          label="Solution"
          value={form.difficulty.solution}
          onChange={(solution) => updateDifficulty({ solution })}
          rows={4}
        />
        <Field
          label="Résultat"
          value={form.difficulty.result}
          onChange={(result) => updateDifficulty({ result })}
          rows={3}
        />
      </Group>

      <Group title="Image de la liste">
        <ImagePicker
          name="image de la liste"
          image={form.cover}
          maxWidth={COVER_WIDTH}
          onPick={(cover) => update({ cover })}
          onRemove={() => update({ cover: null })}
        />
        {form.cover && (
          <Field
            label="Description de l'image"
            value={form.imageAlt}
            onChange={(imageAlt) => update({ imageAlt })}
            help="Lue aux personnes malvoyantes"
            optional
          />
        )}
      </Group>

      <Group title="Captures">
        {form.captures.map((capture, index) => (
          <fieldset key={index} className="mt-6 border-l-2 border-neutral-200 pl-5 dark:border-neutral-800">
            <legend className="sr-only">Capture {index + 1}</legend>
            <ImagePicker
              name={`capture ${index + 1}`}
              image={capture}
              maxWidth={CAPTURE_WIDTH}
              onPick={(image) => updateCapture(index, image)}
              onRemove={() => update({ captures: form.captures.filter((_, i) => i !== index) })}
            />
            <Field
              label="Légende"
              value={capture.caption}
              onChange={(caption) => updateCapture(index, { caption })}
            />
            <Field
              label="Description de l'image"
              value={capture.alt}
              onChange={(alt) => updateCapture(index, { alt })}
              help="Lue aux personnes malvoyantes"
              optional
            />
          </fieldset>
        ))}
        <ImagePicker
          name="nouvelle capture"
          image={null}
          maxWidth={CAPTURE_WIDTH}
          onPick={(image) => update({ captures: [...form.captures, { ...image, alt: "", caption: "" }] })}
        />
      </Group>

      <div className="sticky bottom-0 mt-12 flex flex-wrap items-center gap-5 border-t border-neutral-200 bg-white py-5 dark:border-neutral-800 dark:bg-[#0a0a0a]">
        <button
          disabled={pending}
          className="rounded-xl bg-emerald-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50"
        >
          {pending ? "Enregistrement..." : "Enregistrer"}
        </button>
        <a
          href={`/etudes-de-cas/${study.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 text-sm font-medium hover:underline"
        >
          Voir la page
        </a>
        <p role="status" className="text-sm text-emerald-700 dark:text-emerald-400">
          {saved && "Modifications en ligne."}
        </p>
        {error && (
          <p role="alert" className="w-full text-sm text-red-700 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
