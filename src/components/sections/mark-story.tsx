"use client";

import { useState } from "react";
import { LetterB } from "@/components/brand/logo";
import { BYTE, MARK_VIEWBOX } from "@/components/loaders/brand-geometry";

const PARTS = [
  {
    id: "letter",
    title: "The letter",
    text: "A geometric B where every stroke is one module. Structure you can count on.",
  },
  {
    id: "layer",
    title: "The layer",
    text: "A sky copy, offset down and to the right. Knowledge stacking up, layer on layer.",
  },
  {
    id: "byte",
    title: "The byte",
    text: "One navy square: the digital unit, and the cursor waiting for the next idea.",
  },
];

/** The logo taken apart. Pointing at a part, or focusing it, lights it up in the drawing. */
export function MarkStory() {
  const [part, setPart] = useState("layer");
  const style = (id: string, transform?: string) => ({ opacity: part === id ? 1 : 0.18, transform });
  const motion = "transition-[opacity,transform] duration-500 ease-out-expo";

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="mx-auto aspect-square w-full max-w-[420px] rounded-[28px] border bg-card bg-brand-dots p-10">
        <svg viewBox={MARK_VIEWBOX} aria-hidden="true" className="size-full overflow-visible">
          <LetterB
            fill="var(--mark-layer)"
            className={motion}
            style={style("layer", part === "layer" ? "translate(6px, 6px)" : "translate(4px, 4px)")}
          />
          <LetterB fill="var(--mark-letter)" className={motion} style={style("letter")} />
          <rect
            {...BYTE}
            fill="var(--mark-byte)"
            className={motion}
            style={style("byte", part === "byte" ? "translateY(-2px)" : undefined)}
          />
        </svg>
      </div>
      <div className="space-y-3">
        {PARTS.map(({ id, title, text }) => (
          <button
            key={id}
            type="button"
            aria-pressed={part === id}
            onMouseEnter={() => setPart(id)}
            onFocus={() => setPart(id)}
            onClick={() => setPart(id)}
            className="block w-full rounded-xl border bg-card p-5 text-left transition-colors duration-base hover:border-navy aria-pressed:border-cobalt-500 aria-pressed:bg-secondary"
          >
            <span className="block font-display text-xl font-bold tracking-[-0.02em]">{title}</span>
            <span className="mt-1 block text-[15px] leading-[1.6] text-muted-foreground">{text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
