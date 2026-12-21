import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { PostDate } from "@/components/post-date";
import { postMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { getPosts } from "@/lib/posts";
import { postSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

async function findPost({ params }: Props) {
  const { slug } = await params;
  return (await getPosts()).find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return postMetadata(await findPost(props));
}

export default async function PostPage(props: Props) {
  const post = await findPost(props);
  const { Body } = post;
  return (
    <article>
      <JsonLd data={postSchema(post)} />
      <PageHeader
        crumbs={[pages.blog, { label: post.title, path: post.path }]}
        title={post.title}
        lede={post.description}
      >
        <p className="mt-6 text-sm text-muted-foreground">
          By {post.author}, <PostDate value={post.published} />
          {post.updated !== post.published && (
            <>
              . Updated <PostDate value={post.updated} />
            </>
          )}
        </p>
      </PageHeader>
      <div className="shell pb-20">
        <div className="article max-w-2xl">
          <Body />
        </div>
      </div>
    </article>
  );
}
