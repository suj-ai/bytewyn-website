import type { Metadata } from "next";
import { pages, type PageKey } from "./pages";
import type { Post } from "./posts";
import { site } from "./site";

type Input = {
  path: string;
  title: string;
  description: string;
  image: string;
  article?: { published: string; updated: string; author: string };
};

/** Next replaces nested fields such as `openGraph` instead of merging them, so each page sends the full set. */
function build({ path, title, description, image, article }: Input): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  const shared = { title, description, url: path, siteName: site.name, locale: site.locale, images };
  return {
    title,
    description,
    alternates: { canonical: path, types: { "text/plain": "/llms.txt" } },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.published,
          modifiedTime: article.updated,
          authors: [article.author],
        }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const pageMetadata = (key: PageKey) => build({ ...pages[key], image: `/og/${key}` });

export const postMetadata = (post: Post) =>
  build({
    path: post.path,
    title: post.title,
    description: post.description,
    image: `/og/post-${post.slug}`,
    article: { published: post.published, updated: post.updated, author: post.author },
  });
