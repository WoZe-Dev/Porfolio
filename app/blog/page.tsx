export const dynamic = 'force-dynamic'
export const revalidate = 0 // Désactiver le cache

import Link from "next/link";
import { Clock, Calendar, FileText } from "lucide-react";
import { NavbarDemo } from "@/components/navbar-menu";
import Footer from "@/components/footer";
import { listPostSlugs, readPublishedPost } from "@/lib/posts";

// Types
type Post = {
  slug: string;
  title: string;
  subtitle: string;
  date: Date | null;
  readingTime?: string;
};

function parseDate(value: unknown): Date | null {
  if (!value) return null;
  const date = new Date(value as string);
  return isNaN(date.getTime()) ? null : date;
}

function getPosts(): Post[] {
  return listPostSlugs().flatMap((slug) => {
    const post = readPublishedPost(slug);
    if (!post) return [];

    const { data } = post;
    return [{
      slug,
      title: data.title,
      subtitle: data.subtitle,
      date: parseDate(data.publishDate || data.date),
      readingTime: data.readingTime,
    }];
  });
}

export default function BlogPage() {
  const postsByYear = new Map<number, Post[]>();
  for (const post of getPosts()) {
    // Les articles sans date sont regroupés sous 0, donc affichés en dernier
    const year = post.date?.getFullYear() ?? 0;
    postsByYear.set(year, [...(postsByYear.get(year) ?? []), post]);
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black text-neutral-700 dark:text-neutral-500">
      <NavbarDemo />

      <main className="container mx-auto">
        <div className="flex flex-col gap-3 w-full max-w-[90ch] mx-auto p-6 md:py-13">
          {Array.from(postsByYear)
            .sort(([yearA], [yearB]) => yearB - yearA)
            .map(([year, yearPosts]) => (
              <section key={year} className="space-y-6">
                {yearPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col justify-between gap-2 md:flex-row md:items-start md:gap-6"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h2 className="flex items-center gap-2 text-lg font-bold text-neutral-700 group-hover:text-neutral-900 dark:text-neutral-500 dark:group-hover:text-neutral-300 md:text-xl">
                          <FileText className="w-[1em] h-[1em] flex-shrink-0" />
                          <span className="truncate">{post.title}</span>
                        </h2>
                      </div>
                      <p className="mt-1 text-neutral-500 line-clamp-2 group-hover:text-neutral-700 dark:group-hover:text-neutral-400">
                        {post.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400 md:flex-col md:items-end md:gap-2">
                      {post.date && (
                        <time
                          dateTime={post.date.toISOString()}
                          className="flex items-center gap-2 md:flex-row-reverse"
                        >
                          <Calendar className="w-[1em] h-[1em]" />
                          {post.date.toLocaleDateString('fr-FR', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </time>
                      )}
                      {post.readingTime && (
                        <span className="flex items-center gap-2 md:flex-row-reverse">
                          <Clock className="w-[1em] h-[1em]" />
                          {post.readingTime}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </section>
            ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}