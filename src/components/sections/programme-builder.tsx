"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { levels } from "@/content/programme";
import { pages } from "@/lib/pages";

/** Picks levels and hands them to the contact form as `?levels=1,2`. */
export function ProgrammeBuilder() {
  const [picked, setPicked] = useState([1, 2]);
  const toggle = (level: number) =>
    setPicked((current) =>
      current.includes(level) ? current.filter((item) => item !== level) : [...current, level].sort(),
    );

  const summary =
    picked.length === 0
      ? "Pick at least one level. You can also ask for specific modules."
      : picked.length === levels.length
        ? "The complete three-level programme."
        : `Your selection: ${picked.map((level) => levels[level - 1].title).join(" and ")}.`;

  return (
    <div className="flex flex-col gap-5 rounded-2xl border bg-card p-5 sm:p-6 lg:flex-row lg:items-center">
      <div className="flex-1">
        <h3 id="builder" className="text-lg">
          Build your programme
        </h3>
        <div role="group" aria-labelledby="builder" className="mt-3 flex flex-wrap gap-2">
          {levels.map((level, index) => {
            const on = picked.includes(index + 1);
            const Icon = on ? Check : Plus;
            return (
              <button
                key={level.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(index + 1)}
                className="press inline-flex h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
              >
                <Icon aria-hidden="true" className="size-4" />
                Level {index + 1} · {level.title}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
          {summary}
        </p>
      </div>
      <ButtonLink href={picked.length ? `${pages.contact.path}?levels=${picked.join(",")}` : pages.contact.path}>
        Enquire for this selection
      </ButtonLink>
    </div>
  );
}
