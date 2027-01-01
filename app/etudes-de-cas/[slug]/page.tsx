import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Github, Globe } from "lucide-react";
import { NavbarDemo } from "@/components/navbar-menu";
import Footer from "@/components/footer";
import { caseStudies } from "@/content/case-studies";

interface CaseStudyPageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const study = caseStudies.find(({ slug }) => slug === params.slug);
  if (!study) return {};
  return {
    title: `${study.title} : étude de cas - Ilia Choumitzky`,
    description: study.summary,
  };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xl font-bold text-neutral-900 dark:text-white">{title}</h2>
      {children}
    </section>
  );
}

const buttonClass =
  "flex items-center gap-2 rounded-2xl border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-900 hover:text-white dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-100 dark:hover:text-neutral-900";

const pagerClass =
  "flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400";

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const index = caseStudies.findIndex(({ slug }) => slug === params.slug);
  if (index === -1) notFound();

  const study = caseStudies[index];
  const previous = caseStudies[index - 1];
  const next = caseStudies[index + 1];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <NavbarDemo />
      <main className="mx-auto px-5 pb-16 pt-32 leading-relaxed text-neutral-700 dark:text-neutral-300">
        <Link href="/etudes-de-cas" className={pagerClass}>
          <ArrowLeft className="h-4 w-4" />
          Toutes les études de cas
        </Link>

        <header className="mt-6">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">{study.context}</p>
          <h1 className="mt-1 text-[2rem] font-semibold leading-tight text-neutral-900 dark:text-neutral-100">
            {study.title}
          </h1>
          <p className="mt-3 text-lg">{study.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {study.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-xl bg-neutral-700/10 px-2 py-1 text-xs dark:bg-neutral-200/10"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            {study.website && (
              <a href={study.website} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                <Globe className="h-4 w-4" />
                Voir le site
              </a>
            )}
            <a href={study.source} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              <Github className="h-4 w-4" />
              Code source
            </a>
          </div>
        </header>

        <Section title="Le problème">
          {study.problem.map((paragraph) => (
            <p key={paragraph} className="mb-3">
              {paragraph}
            </p>
          ))}
        </Section>

        <Section title="Mon rôle">
          <ul className="list-disc space-y-2 pl-5 marker:text-emerald-600">
            {study.role.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section title="Les choix techniques">
          <dl className="space-y-5">
            {study.choices.map((choice) => (
              <div key={choice.title}>
                <dt className="font-semibold text-neutral-900 dark:text-white">{choice.title}</dt>
                <dd className="mt-1">{choice.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="La difficulté résolue">
          <div className="rounded-3xl border border-emerald-600/40 bg-emerald-500/5 p-5">
            <h3 className="font-semibold text-neutral-900 dark:text-white">{study.difficulty.title}</h3>
            <p className="mt-3">{study.difficulty.problem}</p>
            <p className="mt-3">
              <strong className="text-neutral-900 dark:text-white">Solution : </strong>
              {study.difficulty.solution}
            </p>
            <p className="mt-3">
              <strong className="text-neutral-900 dark:text-white">Résultat : </strong>
              {study.difficulty.result}
            </p>
          </div>
        </Section>

        {study.captures.length > 0 && (
          <Section title={study.captures.length > 1 ? "Captures" : "Capture"}>
            <div className="space-y-8">
              {study.captures.map((capture) => (
                <figure key={capture.src}>
                  <Image
                    src={capture.src}
                    alt={capture.alt}
                    width={capture.width}
                    height={capture.height}
                    sizes="(max-width: 912px) 100vw, 872px"
                    className="h-auto w-full rounded-2xl border border-neutral-200 dark:border-neutral-800"
                  />
                  <figcaption className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                    {capture.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>
        )}

        <nav
          aria-label="Autres études de cas"
          className="mt-14 flex flex-wrap gap-5 border-t border-neutral-200 pt-6 dark:border-neutral-800"
        >
          {previous && (
            <Link href={`/etudes-de-cas/${previous.slug}`} className={pagerClass}>
              <ArrowLeft className="h-4 w-4" />
              {previous.title}
            </Link>
          )}
          {next && (
            <Link href={`/etudes-de-cas/${next.slug}`} className={`${pagerClass} ml-auto`}>
              {next.title}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
