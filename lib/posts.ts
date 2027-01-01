import fs from "fs";
import path from "path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const MAX_SLUG_LENGTH = 150;

export interface PostFields {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  category: string;
  published: boolean;
  publishDate: string;
}

export interface StoredPost {
  slug: string;
  data: Record<string, any>;
  content: string;
}

export function slugify(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, "-");
}

// Le slug vient de l'URL : on refuse tout ce qui pourrait sortir de content/posts
function isSafeSlug(slug: string): boolean {
  return /^[a-z0-9_-]+$/.test(slug);
}

// "new" est réservé à la page de création /connexions/posts/new
export function isUsableSlug(slug: string): boolean {
  return (
    isSafeSlug(slug) &&
    /[a-z0-9]/.test(slug) &&
    slug !== "new" &&
    slug.length <= MAX_SLUG_LENGTH
  );
}

function postPath(slug: string): string {
  return path.join(POSTS_DIR, `${slug}.md`);
}

export function postExists(slug: string): boolean {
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

export function readPost(slug: string): StoredPost | null {
  if (!postExists(slug)) return null;

  const raw = fs.readFileSync(postPath(slug), "utf-8");
  try {
    // L'objet d'options désactive le cache de gray-matter, qui masque les erreurs
    const { data, content } = matter(raw, {});
    return { slug, data, content };
  } catch (error) {
    // En-tête illisible : l'article reste modifiable dans l'admin, mais n'est pas publié
    console.error(`En-tête invalide dans ${slug}.md`, error);
    return { slug, data: {}, content: raw };
  }
}

export function readPublishedPost(slug: string): StoredPost | null {
  const post = readPost(slug);
  return post?.data.published === true ? post : null;
}

// Écrit dans un fichier temporaire puis le renomme : un échec laisse l'original intact
export function writePost(slug: string, fields: PostFields): void {
  const { description, ...frontMatter } = fields;
  const target = postPath(slug);
  const temporary = `${target}.tmp`;

  fs.mkdirSync(POSTS_DIR, { recursive: true });
  try {
    fs.writeFileSync(
      temporary,
      matter.stringify({ content: description }, frontMatter),
      "utf-8"
    );
    fs.renameSync(temporary, target);
  } catch (error) {
    fs.rmSync(temporary, { force: true });
    throw error;
  }
}

export function deletePost(slug: string): void {
  if (postExists(slug)) fs.unlinkSync(postPath(slug));
}
