"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { Ruler } from "@/components/ruler";
import { levels } from "@/content/programme";
import { pages } from "@/lib/pages";
import { cn } from "@/lib/utils";

const steps = ["", "lg:mb-12", "lg:mb-24"];

/** Three rising cards. On the programme page they carry the ids that links and schema point to. */
export function LevelLadder({ linked = false }: { linked?: boolean }) {
  const [active, setActive] = useState(0);

  return (
    <ol className="grid gap-4 lg:grid-cols-3 lg:items-end">
      {levels.map((level, index) => (
        <Reveal as="li" key={level.id} id={linked ? undefined : level.id} delay={index * 120} className={steps[index]}>
          <article
            data-active={active === index}
            onPointerEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            className="group relative rounded-2xl border bg-card p-6 transition-[color,background-color,border-color,scale,box-shadow] duration-300 ease-out-quint data-[active=true]:scale-[1.02] data-[active=true]:border-cobalt-500 data-[active=true]:shadow-xl data-[active=true]:bg-cobalt-500 data-[active=true]:text-white"
          >
            <span
              aria-hidden="true"
              className="absolute -top-2 -right-2 size-6 rounded-[6px] bg-sky transition-colors duration-300 group-data-[active=true]:bg-navy"
            />
            <div className="flex items-baseline justify-between">
              <span
                aria-hidden="true"
                className={cn("font-display text-6xl font-extrabold tracking-[-0.04em]", active !== index && "text-outline")}
              >
                0{index + 1}
              </span>
              <span className="label-mono text-cobalt-600 group-data-[active=true]:text-ice">
                Level {index + 1} · {level.stage}
              </span>
            </div>
            <h3 className="mt-4 text-2xl">
              {linked ? (
                <Link
                  href={`${pages.programme.path}#${level.id}`}
                  className="outline-offset-4 after:absolute after:inset-0 group-data-[active=true]:outline-white"
                >
                  {level.title}
                </Link>
              ) : (
                level.title
              )}
            </h3>
            <p className="mt-2 text-sm leading-[1.6] text-muted-foreground group-data-[active=true]:text-ice">
              {level.summary}
            </p>
            <ul className="mt-5 space-y-2 border-t pt-4 text-sm group-data-[active=true]:border-cobalt-400">
              {level.modules.map((module) => (
                <li key={module} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] size-1.5 shrink-0 rounded-[2px] bg-cobalt-500 group-data-[active=true]:bg-white"
                  />
                  {module}
                </li>
              ))}
            </ul>
            <Ruler
              value={index + 1}
              units={levels.length}
              reading={`Level ${index + 1} of ${levels.length} · ${level.modules.length} modules`}
              tone={active === index ? "light" : "default"}
              className="mt-6"
            />
          </article>
        </Reveal>
      ))}
    </ol>
  );
}
