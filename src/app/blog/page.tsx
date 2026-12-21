import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { PostDate } from "@/components/post-date";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { getPosts } from "@/lib/posts";

export const metadata = pageMetadata("blog");

export default async function BlogPage() {
  const posts = await getPosts();
  // An empty index is a thin page, so the blog does not exist until something is published.
  if (posts.length === 0) notFound();

  return (
    <>
      <PageHeader
        crumbs={[pages.blog]}
        title="Guides to AI and interactive teaching"
        lede="How AI works, explained plainly, and practical advice for teaching it."
      />
      <div className="shell pb-20">
        <ul className="divide-y border-y">
          {posts.map((post) => (
            <li key={post.slug} className="py-8">
              <h2 className="text-2xl sm:text-2xl lg:text-3xl">
                <Link href={post.path} className="transition-colors duration-fast hover:text-link">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-2xl leading-7 text-muted-foreground">{post.description}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                <PostDate value={post.published} />
                {post.draft && ", draft"}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
