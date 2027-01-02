import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NavbarDemo } from "@/components/navbar-menu";
import Footer from "@/components/footer";
import { breakSentences, readCaseStudies } from "@/lib/case-studies";

// Relit le fichier à chaque visite : une modification est visible tout de suite
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Études de cas - Ilia Choumitzky",
  description:
    "Le problème, mon rôle, les choix techniques et la difficulté résolue pour chacun de mes projets.",
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <NavbarDemo />
      <main className="mx-auto px-5 pb-16 pt-32">
        <h1 className="mb-10 text-[2rem] font-semibold leading-tight text-neutral-900 dark:text-neutral-100">
          Études de cas
        </h1>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {readCaseStudies().map((study, index) => (
            <li key={study.slug}>
              <Link
                href={`/etudes-de-cas/${study.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 transition-colors hover:border-emerald-500 dark:border-neutral-800 dark:hover:border-emerald-500"
              >
                {study.image && (
                  <Image
                    src={study.image}
                    alt={study.imageAlt}
                    width={640}
                    height={360}
                    priority={index < 4}
                    className="h-44 w-full bg-neutral-100 object-cover object-top dark:bg-neutral-900"
                  />
                )}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{study.context}</p>
                  <h2 className="mt-1 text-lg font-bold text-neutral-900 dark:text-white">{study.title}</h2>
                  <p className="mt-2 flex-1 whitespace-pre-line text-sm text-neutral-700 dark:text-neutral-300">{breakSentences(study.summary)}</p>
                  <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    Lire l&apos;étude de cas
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
