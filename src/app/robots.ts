import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/**
 * One open rule for search engines and AI crawlers alike. Previews stay out of search through
 * the noindex tag in layout.tsx: blocking them here would stop crawlers from seeing that tag.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
