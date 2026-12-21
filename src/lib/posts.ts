import { readdir } from "node:fs/promises";
import { join } from "node:path";
import type { ComponentType } from "react";
import { isIndexable } from "./site";

/** Exported as `meta` from each file in content/blog. */
export type PostMeta = {
  title: string;
  description: string;
  published: string;
  updated: string;
  /** A real person or the organisation name. Shown on the page and in the schema. */
  author: string;
  /** Drafts show locally and on previews, and return 404 on the live site. */
  draft?: boolean;
};

export type Post = PostMeta & { slug: string; path: string; Body: ComponentType };

export async function getPosts(): Promise<Post[]> {
  const files = await readdir(join(process.cwd(), "content/blog"));
  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const slug = file.replace(/\.mdx$/, "");
        const mod = await import(`../../content/blog/${slug}.mdx`);
        return { ...(mod.meta as PostMeta), slug, path: `/blog/${slug}`, Body: mod.default };
      }),
  );
  return posts
    .filter((post) => !(post.draft && isIndexable))
    .sort((a, b) => b.published.localeCompare(a.published));
}
