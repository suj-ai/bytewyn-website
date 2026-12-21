"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ButtonLink } from "./button-link";

type Item = { label: string; path: string };

/** Both menus are in the server HTML, and the mobile one opens without JavaScript. */
export function NavLinks({ items, contact }: { items: Item[]; contact: Item }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const current = (path: string) =>
    pathname === path || pathname.startsWith(`${path}/`) ? ("page" as const) : undefined;

  // The header outlives each page, so the Back button would otherwise leave the menu open.
  useEffect(() => menu.current?.removeAttribute("open"), [pathname]);

  return (
    <nav aria-label="Main" className="flex flex-1 items-center justify-end lg:justify-between">
      <ul className="hidden gap-1 lg:flex">
        {items.map((item) => (
          <li key={item.path}>
            <Link
              href={item.path}
              aria-current={current(item.path)}
              className="relative block rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-fast after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-cobalt-500 after:transition-transform after:duration-overlay after:ease-out-expo hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:after:scale-x-100"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <ButtonLink href={contact.path} className="hidden h-11 lg:inline-flex">
        Talk to us
      </ButtonLink>

      <details ref={menu} className="disclosure group lg:hidden">
        <summary aria-label="Menu" className="grid size-11 place-items-center rounded-lg border bg-card">
          <Menu aria-hidden="true" className="size-5 group-open:hidden" />
          <X aria-hidden="true" className="hidden size-5 group-open:block" />
        </summary>
        <ul className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y bg-background px-5 py-4 shadow-lg sm:px-8">
          {[...items, contact].map((item, index) => (
            <li key={item.path} className="border-b last:border-b-0">
              <Link
                href={item.path}
                aria-current={current(item.path)}
                onClick={() => menu.current?.removeAttribute("open")}
                className="flex items-baseline gap-4 py-4 font-display text-2xl font-bold tracking-[-0.02em] aria-[current=page]:text-cobalt-500"
              >
                <span aria-hidden="true" className="font-mono text-[11px] text-cobalt-600">
                  0{index + 1}
                </span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
