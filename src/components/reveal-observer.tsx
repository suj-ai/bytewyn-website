"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Hides `[data-reveal]` elements that start below the fold and shows each one when it arrives. */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.removeAttribute("data-waiting");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.setAttribute("data-waiting", "");
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
