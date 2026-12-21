# ByteWyn Academy website

The public marketing site. Next.js App Router, TypeScript, Tailwind 4. Its main job is to be found in search, so every page is static HTML.

Read `.agents/product-marketing.md` before writing copy. The marketing skills in `.claude/skills` read it too.

## Commands

| Command | Does |
| --- | --- |
| `pnpm dev` | Runs the site on http://localhost:3000 |
| `pnpm check` | Lint, build, then crawl the build with `scripts/seo-check.mjs`. Run it before you call work finished |

## SEO rules

- A page starts as an entry in `src/lib/pages.ts`. Metadata, the sitemap, breadcrumbs, share images and `llms.txt` come from it. Set metadata with `pageMetadata(key)`, never by hand.
- One `h1` per page. `PageHeader` renders it with the breadcrumbs. Say what the page is about in the words people search for, and agree with the title.
- Change `updated` only when the content changes in a way readers would notice.
- Keep URLs stable. If one has to change, add a permanent redirect in `next.config.ts`.
- Render content on the server. Use `"use client"` only for the part that responds to input, and keep the text in the HTML.
- Schema lives in `src/lib/schema.ts` and may only state what the page shows. Do not add ratings, prices or FAQ markup: there are no public reviews or prices, and Google no longer shows FAQ results.
- Every image needs `alt`, `width` and `height`. Use `next/image` for photos.
- Link with words that describe the target page.
- Do not publish thin pages. A new page needs something the others do not say.
- Never invent results, client names, testimonials or prices.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
