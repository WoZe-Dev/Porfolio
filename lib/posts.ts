import fs from "fs";
import path from "path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface StoredPost {
  slug: string;
  data: Record<string, any>;
  content: string;
}

// Le slug vient de l'URL : on refuse tout ce qui pourrait sortir de content/posts
function isSafeSlug(slug: string): boolean {
  return /^[a-z0-9_-]+$/.test(slug);
}

function postPath(slug: string): string {
  return path.join(POSTS_DIR, `${slug}.md`);
}

function postExists(slug: string): boolean {
  return isSafeSlug(slug) && fs.existsSync(postPath(slug));
}

export function listPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""))
    .filter(isSafeSlug);
}

function readPost(slug: string): StoredPost | null {
  if (!postExists(slug)) return null;

  const raw = fs.readFileSync(postPath(slug), "utf-8");
  try {
    // L'objet d'options désactive le cache de gray-matter, qui masque les erreurs
    const { data, content } = matter(raw, {});
    return { slug, data, content };
  } catch (error) {
    // En-tête illisible : l'article n'est pas publié
    console.error(`En-tête invalide dans ${slug}.md`, error);
    return { slug, data: {}, content: raw };
  }
}

export function readPublishedPost(slug: string): StoredPost | null {
  const post = readPost(slug);
  return post?.data.published === true ? post : null;
}
