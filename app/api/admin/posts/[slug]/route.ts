import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/authOptions";
import { deletePost, isUsableSlug, postExists, slugify, writePost } from "@/lib/posts"

const asText = (value: unknown) => (typeof value === 'string' ? value : '')

export async function PUT(req: Request, { params }: { params: { slug: string } }) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'admin') {
    return NextResponse.json({ error: "Not authorized" }, { status: 401 })
  }

  let body: any
  try {
    body = await req.json()
  } catch {
    body = null
  }
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 })
  }

  const title = asText(body.title)
  const slug = slugify(title)
  if (!isUsableSlug(slug)) {
    return NextResponse.json({ error: "Ce titre est vide, trop long ou réservé. Choisissez-en un autre." }, { status: 400 })
  }

  const isNew = params.slug === 'new'
  if (!isNew && !postExists(params.slug)) {
    return NextResponse.json({ error: "Cet article n'existe plus." }, { status: 404 })
  }
  if (slug !== params.slug && postExists(slug)) {
    return NextResponse.json({ error: "Un autre article porte déjà ce titre." }, { status: 409 })
  }

  try {
    writePost(slug, {
      title,
      subtitle: asText(body.subtitle),
      description: asText(body.description),
      tags: Array.isArray(body.tags) ? body.tags.map(String) : [],
      category: asText(body.category),
      published: body.published === true,
      publishDate: asText(body.publishDate),
    })
    // L'ancien fichier n'est supprimé qu'une fois le nouveau écrit
    if (!isNew && slug !== params.slug) deletePost(params.slug)
  } catch (error) {
    console.error("Écriture de l'article impossible", error)
    return NextResponse.json({ error: "L'article n'a pas pu être enregistré." }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}

export async function DELETE(req: Request, { params }: { params: { slug: string } }) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'admin') {
    return NextResponse.json({ error: "Not authorized" }, { status: 401 })
  }

  if (!postExists(params.slug)) {
    return NextResponse.json({ error: "Cet article n'existe pas." }, { status: 404 })
  }

  try {
    deletePost(params.slug)
  } catch (error) {
    console.error("Suppression de l'article impossible", error)
    return NextResponse.json({ error: "L'article n'a pas pu être supprimé." }, { status: 500 })
  }
  return NextResponse.json({ success: true })
}
