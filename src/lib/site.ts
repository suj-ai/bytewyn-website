function resolveSiteUrl(): string {
  const value = process.env.SITE_URL?.trim();
  if (value) return new URL(value).origin;
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SITE_URL is not set. Canonicals, the sitemap and share images are built from it. See .env.example.",
    );
  }
  return "http://localhost:3000";
}

const url = resolveSiteUrl();

export const site = {
  url,
  name: "ByteWyn Academy",
  product: "ByteWyn CodeBox",
  description:
    "ByteWyn Academy is an education and technology company in Chennai. It runs AI learning programmes for colleges and builds ByteWyn CodeBox, an interactive learning platform.",
  locale: "en_IN",
  lang: "en-IN",
  city: "Chennai",
  region: "Tamil Nadu",
  country: "IN",
  // Fill these in when they are confirmed. The footer, contact page and Organization schema
  // pick them up, and leave them out while they are empty.
  email: "",
  phone: "",
  /** Official profiles: LinkedIn, YouTube, Instagram. */
  sameAs: [] as string[],
};

/** Only the real production site may be indexed. Previews and local builds get noindex. */
export const isIndexable =
  url.startsWith("https://") &&
  (process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production");

export const absoluteUrl = (path: string) => (path === "/" ? url : `${url}${path}`);
