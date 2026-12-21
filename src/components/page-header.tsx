import Link from "next/link";
import { pages } from "@/lib/pages";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { ByteField, type BytePattern } from "./brand/byte";
import { JsonLd } from "./json-ld";
import { RiseText } from "./rise-text";

/** Breadcrumbs (visible and as schema), the page's single h1, and its opening answer. */
export function PageHeader({
  crumbs,
  title,
  lede,
  pattern,
  tone = "light",
  children,
}: {
  /** Trail after Home. The last item is the current page. */
  crumbs: Crumb[];
  title: string;
  lede: string;
  /** Byte artwork beside the heading. Leave out for reading pages. */
  pattern?: BytePattern;
  tone?: "light" | "navy";
  children?: React.ReactNode;
}) {
  const trail: Crumb[] = [pages.home, ...crumbs];
  return (
    <div className={cn("relative overflow-hidden", tone === "navy" && "dark bg-navy text-foreground")}>
      <JsonLd data={breadcrumbSchema(trail)} />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brand-grid mask-[linear-gradient(to_bottom,black_30%,transparent)]"
      />
      <div
        className={cn(
          "shell relative grid items-center gap-12 py-14 lg:py-24",
          pattern && "lg:grid-cols-[1.7fr_1fr]",
        )}
      >
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="label-mono flex flex-wrap items-center gap-x-2 gap-y-1 text-cobalt-600 dark:text-sky">
              <li aria-hidden="true" className="size-2 rounded-[2px] bg-navy dark:bg-sky" />
              {trail.map((crumb, index) =>
                index === trail.length - 1 ? (
                  <li key={crumb.path} aria-current="page">
                    {crumb.label}
                  </li>
                ) : (
                  <li key={crumb.path} className="flex gap-x-2 text-muted-foreground">
                    <Link href={crumb.path} className="hover:text-foreground hover:underline">
                      {crumb.label}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </li>
                ),
              )}
            </ol>
          </nav>
          <h1 className="mt-6 max-w-4xl">
            <RiseText text={title} />
          </h1>
          <p className="mt-7 max-w-[58ch] animate-settle leading-[1.7] text-muted-foreground md:text-lg">{lede}</p>
          {children}
        </div>
        {pattern && (
          <div className="mx-auto w-60 sm:w-80 lg:mr-0">
            <ByteField pattern={pattern} />
          </div>
        )}
      </div>
    </div>
  );
}
