import Link from "next/link";
import { pages } from "@/lib/pages";
import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";
import { Logo } from "./brand/logo";
import { NavLinks } from "./nav-links";

export async function SiteHeader() {
  const hasPosts = (await getPosts()).length > 0;
  const item = ({ label, path }: { label: string; path: string }) => ({ label, path });
  const items = [
    pages.codebox,
    pages.programme,
    pages.institutions,
    pages.about,
    ...(hasPosts ? [pages.blog] : []),
  ].map(item);

  return (
    <header className="scroll-hairline sticky top-0 z-50 border-b bg-background/95 backdrop-blur-xl">
      <div className="shell flex h-18 items-center gap-8">
        <Link href="/" aria-label={`${site.name} home`} className="flex items-center gap-2.5">
          <Logo />
          <span
            aria-hidden="true"
            className="mt-1.5 animate-settle font-mono text-[13px] font-bold tracking-[0.18em] text-cobalt-500 uppercase"
          >
            Academy
          </span>
        </Link>
        <NavLinks items={items} contact={item(pages.contact)} />
      </div>
    </header>
  );
}
