import { featureGroups } from "@/content/codebox";
import { levels } from "@/content/programme";
import { pages, type SitePage } from "@/lib/pages";
import { getPosts } from "@/lib/posts";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";

/** A plain summary for AI assistants (llmstxt.org). Google does not use it; others may. */
export async function GET() {
  const posts = await getPosts();
  const { blog, ...rest } = pages;
  const link = (page: Pick<SitePage, "title" | "path" | "description">) =>
    `- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`;

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Pages",
    ...Object.values(rest).map(link),
    "",
    "## AI programme levels",
    ...levels.map((level) => `- ${level.title} (${level.stage}): ${level.summary}`),
    "",
    "## CodeBox features",
    ...featureGroups.flatMap((group) => group.features).map(({ name, text }) => `- ${name}: ${text}`),
    ...(posts.length > 0 ? ["", `## ${blog.label}`, ...posts.map(link)] : []),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
