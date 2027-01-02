import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable - Ilia Choumitzky",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white px-5 text-center dark:bg-black">
      <h1 className="text-3xl font-semibold text-neutral-900 dark:text-white">Page introuvable</h1>
      <p className="text-neutral-600 dark:text-neutral-400">Cette page n&apos;existe pas ou a été déplacée.</p>
      <Link href="/" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
