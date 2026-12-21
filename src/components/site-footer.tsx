import Link from "next/link";
import { levels } from "@/content/programme";
import { pages } from "@/lib/pages";
import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";
import { ButtonLink } from "./button-link";
import { Reveal } from "./reveal";

type FooterLink = { label: string; path: string };

export async function SiteFooter() {
  const hasPosts = (await getPosts()).length > 0;
  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: "Learn and teach",
      links: [
        pages.programme,
        pages.codebox,
        ...levels.map((level) => ({ label: level.title, path: `${pages.programme.path}#${level.id}` })),
      ],
    },
    {
      title: "Company",
      links: [pages.institutions, pages.about, ...(hasPosts ? [pages.blog] : []), pages.contact],
    },
  ];

  return (
    <footer className="dark relative overflow-hidden bg-navy text-foreground">
      <div aria-hidden="true" className="absolute inset-0 bg-brand-grid" />
      <div className="shell relative pt-20 pb-10 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="lg:text-6xl">Bring practical AI learning to your campus.</h2>
            <p className="mt-6 max-w-[52ch] leading-[1.7] text-mist">
              We start with colleges and universities in Chennai and Tamil Nadu. Tell us about your
              students and we will plan the levels that fit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={pages.contact.path} variant="white">
                Plan a programme
              </ButtonLink>
              <ButtonLink href={pages.codebox.path} variant="secondary">
                See CodeBox
              </ButtonLink>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-8 self-end">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="label-mono text-sky">{column.title}</p>
                <ul className="mt-4 space-y-3 text-[15px]">
                  {column.links.map((link) => (
                    <li key={link.path}>
                      <Link href={link.path} className="text-mist transition-colors duration-fast hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 1000 136" aria-hidden="true" className="mt-20 w-full select-none">
          <text
            x="2"
            y="104"
            textLength="992"
            paintOrder="stroke"
            strokeWidth="3"
            className="fill-navy stroke-border font-display text-[106px] font-extrabold"
          >
            ByteWyn CodeBox
          </text>
        </svg>

        <div className="mt-8 flex flex-col gap-5 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-on-navy.svg" alt="ByteWyn" width={101} height={24} loading="lazy" />
          <address className="flex flex-wrap gap-x-5 gap-y-1 not-italic">
            <span>
              {site.city}, {site.region}
            </span>
            {site.email && (
              <a className="hover:text-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            )}
            {site.phone && (
              <a className="hover:text-white" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                {site.phone}
              </a>
            )}
          </address>
          <p>© {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
