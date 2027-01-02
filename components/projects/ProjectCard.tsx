import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Globe } from "lucide-react";

interface ProjectCardProps {
  title: string;
  image: string;
  imageAlt: string;
  tags: string[];
  source?: string;
  website?: string;
  /** Identifiant de l'étude de cas dans content/case-studies.json */
  caseStudy: string;
  /** Part personnelle dans un projet d'équipe */
  contribution?: string;
  children: ReactNode;
}

export default function ProjectCard({
  title,
  image,
  imageAlt,
  tags,
  source,
  website,
  caseStudy,
  contribution,
  children,
}: ProjectCardProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-lg dark:border-neutral-900 dark:bg-black">
      <div className="h-48 w-full">
        <Image
          alt={imageAlt}
          className="h-full w-full bg-neutral-100 object-cover object-top dark:bg-neutral-900"
          src={image}
          width={500}
          height={500}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-1 flex-col">
          <div className="mb-10 flex flex-col items-center gap-2 md:mb-4 md:flex-row">
            <h2 className="text-center text-lg font-bold dark:text-white md:text-left">{title}</h2>
          </div>
          <p className="flex-1 text-justify text-sm dark:text-white md:text-left">
            {children}
            {contribution && (
              <>
                <br /><br />
                👤 <span className="font-semibold">Ma contribution :</span> {contribution}
              </>
            )}
          </p>
        </div>
        <div className="mt-9 flex flex-1 flex-col justify-end gap-2">
          <div className="flex flex-wrap justify-center gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-xl bg-neutral-700/10 px-2 py-1 text-xs text-neutral-700 dark:bg-neutral-200/10 dark:text-neutral-200"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            href={`/etudes-de-cas/${caseStudy}`}
            className="flex items-center justify-center gap-1 py-2 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Voir l&apos;étude de cas
            <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="flex items-center justify-center gap-2">
            {source && (
              <a
                href={source}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-2xl bg-[rgba(24,23,23,0.1)] p-2 text-[rgb(24,23,23)] hover:bg-[rgb(24,23,23)] hover:text-[rgb(246,248,250)] dark:bg-[rgb(246,248,250,0.1)] dark:text-[rgb(246,248,250)] dark:hover:bg-[rgb(246,248,250)] hover:dark:text-[rgb(24,23,23)]"
              >
                Code source
                <Github className="h-5 w-5" />
              </a>
            )}
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-2xl p-2 text-neutral-700 hover:bg-neutral-900 hover:text-neutral-50 dark:bg-neutral-600/5 dark:text-neutral-50 dark:hover:bg-neutral-50 dark:hover:text-neutral-900"
              >
                Site web
                <Globe className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
