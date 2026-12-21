# ByteWyn Academy website

The public site for ByteWyn Academy and ByteWyn CodeBox, built with Next.js. Every page is static HTML, so search engines and AI crawlers read the full content without running JavaScript.

## Getting started

Needs Node 22 and pnpm 10.

```sh
pnpm install
cp .env.example .env.local   # then set SITE_URL=http://localhost:3000
pnpm dev                     # http://localhost:3000
pnpm check                   # lint, build and SEO check
```

## Structure

| Path | What it holds |
| --- | --- |
| `src/lib/pages.ts` | Every page's URL, title, description and date |
| `src/lib/site.ts` | Company details, and the rule for when the site may be indexed |
| `src/lib/schema.ts` | Structured data for Google |
| `src/content` | Programme, CodeBox and partnership copy |
| `content/blog` | Articles, one `.mdx` file each |
| `src/app` | Pages, plus `sitemap.ts`, `robots.ts`, `llms.txt` and share images (`og`) |
| `scripts/seo-check.mjs` | Crawls the build and fails on SEO mistakes |

## Add a page

1. Add an entry to `src/lib/pages.ts`.
2. Create `src/app/<path>/page.tsx` with `export const metadata = pageMetadata("<key>")` and a `PageHeader`.
3. Link to it from another page.
4. Run `pnpm check`.

## Add an article

Copy a file in `content/blog`. The file name becomes the URL. Articles with `draft: true` show locally and on previews only. The blog, its menu link and its sitemap entry appear on the live site once one article is published.

## Going live

1. Set `SITE_URL` to the real `https` address in the host's **build** environment. Production builds stop without it.
2. Set `ENQUIRY_API_URL` to the enquiry backend, or the contact form cannot send.
3. Redirect every other address (http, www or non-www, the host's own domain) to `SITE_URL` with one permanent redirect.
4. Fill in `email`, `phone` and `sameAs` in `src/lib/site.ts`.
5. Verify the site in Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml`.
6. Test `/ai-programme` in Google's [Rich Results Test](https://search.google.com/test/rich-results).

On Vercel, preview deployments are noindex automatically. On another host, leave `SITE_URL` as an `http://localhost` address for previews.
