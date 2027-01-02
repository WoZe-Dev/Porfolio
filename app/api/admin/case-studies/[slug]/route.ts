import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { parseCaseStudyFields, updateCaseStudy } from "@/lib/case-studies";

export async function PUT(req: Request, { params }: { params: { slug: string } }) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== "admin") {
    return NextResponse.json({ error: "Connexion requise." }, { status: 401 });
  }

  const fields = parseCaseStudyFields(await req.json().catch(() => null));
  if (typeof fields === "string") {
    return NextResponse.json({ error: fields }, { status: 400 });
  }

  try {
    const result = updateCaseStudy(params.slug, fields);
    if (result === "not-found") {
      return NextResponse.json({ error: "Cette étude de cas n'existe pas." }, { status: 404 });
    }
    if (result === "unknown-image") {
      return NextResponse.json({ error: "Une image n'existe plus. Choisissez-la de nouveau." }, { status: 400 });
    }
  } catch (error) {
    console.error("Écriture de l'étude de cas impossible", error);
    return NextResponse.json({ error: "L'étude de cas n'a pas pu être enregistrée." }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
