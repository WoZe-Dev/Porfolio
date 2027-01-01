import { NextResponse } from "next/server";
import { readPublishedPost } from "@/lib/posts";

export async function GET(req, { params }) {
  const post = readPublishedPost(params.slug);

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json({
    ...post.data,
    slug: post.slug,
    content: post.content,
  });
}
