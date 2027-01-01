// app/api/admin/posts/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";   // ✅ nouveau chemin
import { isUsableSlug, listPostSlugs, postExists, slugify, writePost } from "@/lib/posts";

/*---------------------------------------------------------------
  Exemple : GET  - liste tous les fichiers markdown des articles
----------------------------------------------------------------*/
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any).role !== "admin") {
    return NextResponse.json({ error: "Not authorized" }, { status: 401 });
  }

  const files = listPostSlugs().map((slug) => `${slug}.md`);

  return NextResponse.json({ files }, { status: 200 });
}

/*---------------------------------------------------------------
  Exemple : POST - crée un nouveau brouillon vide
----------------------------------------------------------------*/
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any).role !== "admin") {
    return NextResponse.json({ error: "Not authorized" }, { status: 401 });
  }

  let title = "Nouvel article";
  try {
    const body = await req.json();
    if (body.title) title = String(body.title);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  const slug = slugify(title);

  if (!isUsableSlug(slug)) {
    return NextResponse.json({ error: "Invalid title" }, { status: 400 });
  }
  if (postExists(slug)) {
    return NextResponse.json(
      { error: "File already exists" },
      { status: 409 }
    );
  }

  writePost(slug, {
    title,
    subtitle: "",
    description: "",
    tags: [],
    category: "",
    published: false,
    publishDate: new Date().toISOString(),
  });

  return NextResponse.json({ slug }, { status: 201 });
}
