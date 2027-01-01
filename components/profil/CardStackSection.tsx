"use client";

import { CardStack } from "@/components/ui/card-stack";

const Highlight = ({ children }: { children: React.ReactNode }) => (
  <span className="font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-700/[0.2] dark:text-emerald-500 px-1 py-0.5">
    {children}
  </span>
);

const CARDS = [
  {
    id: 1,
    name: "Ilia Choumitzky",
    designation: "Développeur Full-Stack",
    content: (
      <>
        <h2 className="mb-3 text-lg font-bold leading-snug text-neutral-900 dark:text-white">
          À la recherche d&apos;un poste de{" "}
          <span className="whitespace-nowrap"><Highlight>Développeur Full-Stack</Highlight></span>
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-700 marker:text-emerald-600 dark:text-neutral-200">
          <li><strong>Diplôme :</strong> Master développeur Full-Stack</li>
          <li><strong>Compétences :</strong> front-end, back-end et SQL</li>
          <li><strong>Expérience :</strong> alternance chez Tricycle Environnement</li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    name: "Encore.ts + Next.js",
    designation: "Article SaaS",
    content: (
      <p className="text-sm text-neutral-700 dark:text-neutral-200">
        Créez une application SaaS prête pour la production en{" "}
        <Highlight>TypeScript</Highlight>
        <br />
        <br />
        Apprenez à créer une application SaaS évolutive avec{" "}
        <Highlight>Encore.ts</Highlight> et <Highlight>Next.js</Highlight>.
        Ce modèle intègre Clerk pour l&apos;authentification, Stripe pour les paiements,
        Tailwind et shadcn/ui pour le style.{" "}
        <a href="https://dev.to/encore/build-a-production-ready-saas-application-44nb?ref=dailydev"
           className="mt-4 inline-block text-emerald-600 hover:underline"
           target="_blank" rel="noopener noreferrer">
          Lire l&apos;article
        </a>
      </p>
    ),
  },
  {
    id: 3,
    name: "Nouveautés PHP 8.6",
    content: (
      <>
        <h2 className="mb-3 text-lg font-bold leading-snug text-neutral-900 dark:text-white">
          <Highlight>PHP 8.6</Highlight> est disponible
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-700 marker:text-emerald-600 dark:text-neutral-200">
          <li>Application partielle de fonctions</li>
          <li>Nouvelle classe Duration et fonction clamp()</li>
          <li>API de polling pour les flux</li>
        </ul>
        <a href="https://www.php.net/releases/8.6/fr.php"
           className="mt-2 inline-block text-sm text-emerald-600 hover:underline"
           target="_blank" rel="noopener noreferrer">
          Lire l&apos;annonce
        </a>
      </>
    ),
  },
  {
    id: 4,
    name: "Nouveautés TypeScript 7",
    content: (
      <>
        <h2 className="mb-3 text-lg font-bold leading-snug text-neutral-900 dark:text-white">
          <Highlight>TypeScript 7</Highlight> est disponible
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-700 marker:text-emerald-600 dark:text-neutral-200">
          <li>Compilateur réécrit en Go</li>
          <li>Builds complets environ 10 fois plus rapides</li>
          <li>Vérification des types en parallèle</li>
        </ul>
        <a href="https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/"
           className="mt-2 inline-block text-sm text-emerald-600 hover:underline"
           target="_blank" rel="noopener noreferrer">
          Lire l&apos;annonce
        </a>
      </>
    ),
  },
];

export default function CardStackSection() {
  return (
    <div className="profil-cardstack-wrap">
      <CardStack items={CARDS} offset={10} scaleFactor={0.06} />
    </div>
  );
}
