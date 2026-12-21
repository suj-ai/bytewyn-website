import { levels } from "@/content/programme";
import { pages, type SitePage } from "./pages";
import type { Post } from "./posts";
import { absoluteUrl, site } from "./site";

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

/** On every page. Other nodes point at these ids instead of repeating them. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      alternateName: "ByteWyn",
      url: site.url,
      description: site.description,
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
      address: {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressRegion: site.region,
        addressCountry: site.country,
      },
      ...(site.email && { email: site.email }),
      ...(site.phone && { telephone: site.phone }),
      ...(site.sameAs.length > 0 && { sameAs: site.sameAs }),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      alternateName: "ByteWyn",
      url: site.url,
      inLanguage: site.lang,
      publisher: { "@id": organizationId },
    },
  ],
};

export type Crumb = Pick<SitePage, "label" | "path">;

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.label,
    item: absoluteUrl(crumb.path),
  })),
});

/** No `offers` or ratings: CodeBox has no public price or reviews, and schema must match the page. */
export const codeboxSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.product,
  url: absoluteUrl(pages.codebox.path),
  description: pages.codebox.description,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web, mobile and desktop",
  publisher: { "@id": organizationId },
};

/** Google's course list, all-in-one form: one page, each course at its own anchor. */
export const courseListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: levels.map((level, index) => {
    const url = `${absoluteUrl(pages.programme.path)}#${level.id}`;
    return {
      "@type": "ListItem",
      position: index + 1,
      url,
      item: {
        "@type": "Course",
        url,
        name: level.title,
        description: level.summary,
        provider: { "@type": "Organization", "@id": organizationId, name: site.name, url: site.url },
      },
    };
  }),
};

export const postSchema = (post: Post) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.description,
  image: absoluteUrl(`/og/post-${post.slug}`),
  datePublished: post.published,
  dateModified: post.updated,
  mainEntityOfPage: absoluteUrl(post.path),
  author:
    post.author === site.name ? { "@id": organizationId } : { "@type": "Person", name: post.author },
  publisher: { "@id": organizationId },
});
