"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";

export interface PickedImage {
  src: string;
  width: number;
  height: number;
  /** Présent tant que l'image n'a pas été envoyée au serveur */
  file?: Blob;
}

const toBlob = (canvas: HTMLCanvasElement, type: string) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));

/** Réduit l'image et la convertit en WebP, ou en JPEG si le navigateur ne sait pas écrire de WebP */
async function shrink(file: File, maxWidth: number): Promise<PickedImage> {
  const url = URL.createObjectURL(file);
  try {
    const image = new window.Image();
    image.src = url;
    await image.decode();

    const ratio = Math.min(1, maxWidth / image.naturalWidth);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.naturalWidth * ratio);
    canvas.height = Math.round(image.naturalHeight * ratio);
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    let blob = await toBlob(canvas, "image/webp");
    if (blob?.type !== "image/webp") blob = await toBlob(canvas, "image/jpeg");
    if (!blob) throw new Error("Conversion impossible");
    return { src: URL.createObjectURL(blob), width: canvas.width, height: canvas.height, file: blob };
  } finally {
    URL.revokeObjectURL(url);
  }
}

interface ImagePickerProps {
  /** Nom de l'image, lu par les lecteurs d'écran avec chaque bouton */
  name: string;
  image: PickedImage | null;
  maxWidth: number;
  onPick: (image: PickedImage) => void;
  onRemove?: () => void;
}

export default function ImagePicker({ name, image, maxWidth, onPick, onRemove }: ImagePickerProps) {
  const [error, setError] = useState("");

  async function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    setError("");
    try {
      onPick(await shrink(file, maxWidth));
    } catch {
      setError("Cette image ne peut pas être lue. Essayez un fichier JPG, PNG ou WebP.");
    }
    input.value = "";
  }

  return (
    <div className="mt-5">
      {image && (
        <Image
          src={image.src}
          alt={`Aperçu : ${name}`}
          width={image.width}
          height={image.height}
          className="h-auto max-h-72 w-auto max-w-full rounded-xl border border-neutral-200 dark:border-neutral-800"
        />
      )}
      <div className="mt-2 flex flex-wrap gap-x-5">
        <label className="relative cursor-pointer rounded py-2.5 text-sm font-semibold text-emerald-700 focus-within:ring-2 focus-within:ring-emerald-600 hover:underline dark:text-emerald-400">
          {image ? "Remplacer" : "Ajouter une image"}
          <span className="sr-only"> : {name}</span>
          <input type="file" accept="image/*" onChange={handleChange} className="sr-only" />
        </label>
        {image && onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="py-2.5 text-sm font-medium text-red-700 hover:underline dark:text-red-400"
          >
            Retirer
            <span className="sr-only"> : {name}</span>
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
