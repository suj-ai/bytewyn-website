import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { pageKeys, pages } from "@/lib/pages";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Share images, 1200x630: /og/<page key> and /og/post-<slug>. Drawn once, at build time. */
async function headlines(): Promise<Record<string, string>> {
  const posts = await getPosts();
  return Object.fromEntries([
    ...pageKeys.map((key) => [key, pages[key].title.split(" | ")[0]]),
    ...posts.map((post) => [`post-${post.slug}`, post.title]),
  ]);
}

export async function generateStaticParams() {
  return Object.keys(await headlines()).map((id) => ({ id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [all, font, logo] = await Promise.all([
    headlines(),
    readFile(
      join(process.cwd(), "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff"),
    ),
    readFile(join(process.cwd(), "public/logo-on-navy.svg"), "base64"),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0b132b",
          color: "#ffffff",
          fontFamily: "Jakarta",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/svg+xml;base64,${logo}`} alt="" width={253} height={60} />
        <div style={{ fontSize: 68, lineHeight: 1.15, letterSpacing: -2, maxWidth: 980 }}>{all[id]}</div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Jakarta", data: font, weight: 600 }] },
  );
}
