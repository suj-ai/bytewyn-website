import type { MetadataRoute } from "next";
import { pages, type SitePage } from "@/lib/pages";
import { getPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const { blog, ...rest } = pages;
  const entries: Pick<SitePage, "path" | "updated">[] = [...Object.values(rest)];
  if (posts.length > 0) {
    const latest = posts.map((post) => post.updated).sort().at(-1)!;
    entries.push({ path: blog.path, updated: latest }, ...posts);
  }
  // Google ignores priority and changefreq, so only lastmod is sent.
  return entries.map(({ path, updated }) => ({ url: absoluteUrl(path), lastModified: updated }));
}
