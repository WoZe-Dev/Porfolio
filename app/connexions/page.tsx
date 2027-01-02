import type { Metadata } from "next";
import Link from "next/link";
import { readCaseStudies } from "@/lib/case-studies";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Tableau de bord" };

export default function AdminPage() {
  return (
    <main className="mx-auto px-5 py-12">
      <Link href="/" className="text-sm text-neutral-600 hover:underline dark:text-neutral-400">
        Retour au site
      </Link>
      <h1 className="mb-8 mt-4 text-[2rem] font-semibold leading-tight">Études de cas</h1>

      <ul className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
        {readCaseStudies().map((study) => (
          <li key={study.slug}>
            <Link
              href={`/connexions/etudes-de-cas/${study.slug}`}
              className="group flex items-center gap-5 py-5"
            >
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{study.title}</span>
                <span className="block text-sm text-neutral-600 dark:text-neutral-400">{study.context}</span>
              </span>
              <span className="text-sm font-semibold text-emerald-700 group-hover:underline dark:text-emerald-400">
                Modifier
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
