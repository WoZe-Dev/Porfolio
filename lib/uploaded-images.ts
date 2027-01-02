import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";

// Hors de public/ : Next.js ne voit pas les fichiers ajoutés à public/ après son démarrage
const DIR = path.join(process.cwd(), "content", "images");
const URL_PREFIX = "/api/images/";
const SAFE_NAME = /^[a-f0-9-]{36}\.(webp|jpg)$/;

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

/** Reconnaît le format au contenu du fichier, pas à son nom */
function detectExtension(data: Buffer): "webp" | "jpg" | null {
  if (data.toString("latin1", 0, 4) === "RIFF" && data.toString("latin1", 8, 12) === "WEBP") return "webp";
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "jpg";
  return null;
}

/** Enregistre l'image et renvoie son adresse, ou null si le format est refusé */
export function saveImage(data: Buffer): string | null {
  const extension = detectExtension(data);
  if (!extension) return null;
  const name = `${randomUUID()}.${extension}`;
  fs.mkdirSync(DIR, { recursive: true });
  fs.writeFileSync(path.join(DIR, name), data);
  return URL_PREFIX + name;
}

export function readImage(name: string): { data: Buffer; type: string } | null {
  const file = path.join(DIR, name);
  if (!SAFE_NAME.test(name) || !fs.existsSync(file)) return null;
  return { data: fs.readFileSync(file), type: name.endsWith(".webp") ? "image/webp" : "image/jpeg" };
}

function uploadedName(src: string): string | null {
  const name = src.startsWith(URL_PREFIX) ? src.slice(URL_PREFIX.length) : "";
  return SAFE_NAME.test(name) ? name : null;
}

export function isUploadedImage(src: string): boolean {
  const name = uploadedName(src);
  return name !== null && fs.existsSync(path.join(DIR, name));
}

/** Ne touche qu'aux images envoyées depuis le tableau de bord, jamais à celles de public/ */
export function deleteUploadedImage(src: string): void {
  const name = uploadedName(src);
  if (name) fs.rmSync(path.join(DIR, name), { force: true });
}
