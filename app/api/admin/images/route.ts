import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { MAX_IMAGE_SIZE, saveImage } from "@/lib/uploaded-images";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== "admin") {
    return NextResponse.json({ error: "Connexion requise." }, { status: 401 });
  }

  const tooBig = NextResponse.json({ error: "L'image dépasse 5 Mo." }, { status: 413 });
  if (Number(req.headers.get("content-length")) > MAX_IMAGE_SIZE) return tooBig;
  const data = Buffer.from(await req.arrayBuffer());
  if (data.length > MAX_IMAGE_SIZE) return tooBig;

  try {
    const src = saveImage(data);
    if (!src) return NextResponse.json({ error: "Ce format d'image n'est pas accepté." }, { status: 400 });
    return NextResponse.json({ src }, { status: 201 });
  } catch (error) {
    console.error("Écriture de l'image impossible", error);
    return NextResponse.json({ error: "L'image n'a pas pu être enregistrée." }, { status: 500 });
  }
}
