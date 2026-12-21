/**
 * Starts the production build, reads the sitemap and checks the HTML a crawler receives.
 * Run `pnpm build` first. Exits with 1 and a list if anything is wrong.
 */
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";

const PORT = process.env.SEO_CHECK_PORT ?? "4319";
const LOCAL = `http://localhost:${PORT}`;
const problems = [];
const report = (where, message) => problems.push(`${where}: ${message}`);

const decode = (text) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const all = (html, pattern) => [...html.matchAll(pattern)].map((match) => decode(match[1]));
const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const get = (path) => fetch(LOCAL + path, { redirect: "manual" });

/** The content of the only <meta> with this name or property. */
function meta(html, key) {
  const tags = html.match(/<meta [^>]*>/g) ?? [];
  const found = tags.filter((tag) => (attribute(tag, "name") ?? attribute(tag, "property")) === key);
  return { count: found.length, content: found[0] && decode(attribute(found[0], "content") ?? "") };
}

async function waitForServer(server) {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error("next start stopped. Is there a build, and is the port free?");
    try {
      await get("/robots.txt");
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error("The server did not start within 15 seconds.");
}

async function check() {
  const sitemap = await (await get("/sitemap.xml")).text();
  const urls = all(sitemap, /<loc>([^<]+)<\/loc>/g);
  if (urls.length === 0) return report("/sitemap.xml", "lists no pages");
  const { origin } = new URL(urls[0]);
  const listed = new Set(urls.map((url) => new URL(url).pathname));

  const robots = await (await get("/robots.txt")).text();
  if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) report("/robots.txt", "does not point at the sitemap");
  if (/^Disallow: \/\s*$/m.test(robots)) report("/robots.txt", "blocks the whole site");

  const titles = new Map();
  const descriptions = new Map();
  const linkedFrom = new Map();
  const targets = new Set(["/llms.txt"]);
  const anchors = new Map();
  const ids = new Map();
  const indexing = new Set();

  const unique = (seen, value, path, label) => {
    if (seen.has(value)) report(path, `same ${label} as ${seen.get(value)}`);
    seen.set(value, path);
  };

  for (const path of listed) {
    const response = await get(path);
    if (response.status !== 200) {
      report(path, `is in the sitemap but answers ${response.status}`);
      continue;
    }
    const html = await response.text();
    ids.set(path, new Set(all(html, /\sid="([^"]+)"/g)));

    const title = all(html, /<title>([^<]*)<\/title>/g);
    if (title.length !== 1) report(path, `has ${title.length} title tags`);
    else {
      if (title[0].length < 20 || title[0].length > 60) report(path, `title is ${title[0].length} characters (20 to 60)`);
      unique(titles, title[0], path, "title");
    }

    const description = meta(html, "description");
    if (description.count !== 1) report(path, `has ${description.count} meta descriptions`);
    else {
      const { length } = description.content;
      if (length < 70 || length > 160) report(path, `description is ${length} characters (70 to 160)`);
      unique(descriptions, description.content, path, "description");
    }

    const canonicals = (html.match(/<link [^>]*rel="canonical"[^>]*>/g) ?? []).map((tag) => attribute(tag, "href"));
    const expected = path === "/" ? origin : origin + path;
    if (canonicals.length !== 1 || canonicals[0] !== expected)
      report(path, `canonical is ${canonicals.join(", ") || "missing"}, expected ${expected}`);

    const headings = (html.match(/<h1[\s>]/g) ?? []).length;
    if (headings !== 1) report(path, `has ${headings} h1 headings`);
    let previous = 1;
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    for (const level of all(main, /<h([1-6])[\s>]/g).map(Number)) {
      if (level > previous + 1) report(path, `jumps from h${previous} to h${level}`);
      previous = level;
    }

    if (!/<html [^>]*lang="/.test(html)) report(path, "has no lang on <html>");
    indexing.add(meta(html, "robots").content?.includes("noindex") ? "noindex" : "index");

    for (const key of ["og:title", "og:description", "og:url", "og:image", "twitter:card"])
      if (meta(html, key).count !== 1) report(path, `needs exactly one ${key}`);
    const image = meta(html, "og:image").content;
    if (image) targets.add(new URL(image).pathname);

    for (const tag of html.match(/<img [^>]*>/g) ?? [])
      if (attribute(tag, "alt") === undefined || !attribute(tag, "width") || !attribute(tag, "height"))
        report(path, `image needs alt, width and height: ${attribute(tag, "src")}`);

    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
    if (schemas.length === 0) report(path, "has no structured data");
    for (const [, json] of schemas) {
      try {
        if (!JSON.parse(json)["@context"]) report(path, "has JSON-LD without @context");
      } catch {
        report(path, "has JSON-LD that does not parse");
      }
    }
    if (path !== "/" && !html.includes('"BreadcrumbList"')) report(path, "has no breadcrumb schema");

    for (const href of all(html, /<a [^>]*href="([^"]+)"/g)) {
      const url = new URL(href, LOCAL + path);
      if (url.origin !== LOCAL) continue;
      targets.add(url.pathname);
      if (url.pathname !== path) linkedFrom.set(url.pathname, path);
      if (url.hash) anchors.set(url.pathname + url.hash, path);
    }
  }

  for (const path of listed) if (!linkedFrom.has(path)) report(path, "no other page links to it");
  for (const target of targets) {
    const { status } = await get(target);
    if (status !== 200) report(target, `answers ${status}, linked from ${linkedFrom.get(target) ?? "page metadata"}`);
  }
  for (const [anchor, from] of anchors) {
    const [path, id] = anchor.split("#");
    if (!ids.get(path)?.has(id)) report(from, `links to ${anchor}, which does not exist`);
  }
  for (const path of ["/no-such-page", "/blog/no-such-post"]) {
    const { status } = await get(path);
    if (status !== 404) report(path, `should answer 404, answers ${status}`);
  }

  if (indexing.size > 1) report("site", "some pages are noindex and some are not");
  const blocked = indexing.has("noindex");
  if (blocked && origin.startsWith("https://") && !["preview", "development"].includes(process.env.VERCEL_ENV))
    report("site", `is noindex although SITE_URL is ${origin}`);
  console.log(`Checked ${listed.size} pages for ${origin} (${blocked ? "noindex: not a production address" : "indexable"}).`);
}

await readFile(".next/BUILD_ID").catch(() => {
  console.error("No build found. Run pnpm build first.");
  process.exit(1);
});
// Otherwise the check would quietly read whatever is already running there.
if (await get("/").then(() => true, () => false)) {
  console.error(`Port ${PORT} is in use. Stop that server or set SEO_CHECK_PORT.`);
  process.exit(1);
}
const server = spawn("node_modules/.bin/next", ["start", "-p", PORT], { stdio: ["ignore", "ignore", "inherit"] });
try {
  await waitForServer(server);
  await check();
} finally {
  server.kill();
}
if (problems.length > 0) {
  console.error(`\n${problems.length} SEO problem(s):\n${problems.map((problem) => `  ${problem}`).join("\n")}`);
  process.exit(1);
}
console.log("No SEO problems found.");
