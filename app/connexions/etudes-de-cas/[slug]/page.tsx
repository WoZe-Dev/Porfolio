import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readCaseStudies } from "@/lib/case-studies";
import EditCaseStudyForm from "./EditCaseStudyForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Modifier une étude de cas" };

export default function EditCaseStudyPage({ params }: { params: { slug: string } }) {
  const study = readCaseStudies().find(({ slug }) => slug === params.slug);
  if (!study) notFound();

  return (
    <main className="mx-auto px-5 py-12">
      <Link href="/connexions" className="text-sm text-neutral-600 hover:underline dark:text-neutral-400">
        Toutes les études de cas
      </Link>
      <h1 className="mb-8 mt-4 text-[2rem] font-semibold leading-tight">{study.title}</h1>
      <EditCaseStudyForm study={study} />
    </main>
  );
}
