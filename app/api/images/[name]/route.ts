import { readImage } from "@/lib/uploaded-images";

export async function GET(_req: Request, { params }: { params: { name: string } }) {
  const image = readImage(params.name);
  if (!image) return new Response("Image introuvable", { status: 404 });

  return new Response(new Uint8Array(image.data), {
    headers: {
      "Content-Type": image.type,
      "X-Content-Type-Options": "nosniff",
      // Une image remplacée change de nom : l'ancienne adresse peut rester en cache
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
