"use client";

import { Play, Sparkles } from "lucide-react";
import { useState } from "react";
import { Window } from "@/components/brand/window";
import { Button } from "@/components/ui/button";

const CODE: { code: string; note?: string }[] = [
  { code: "import numpy as np" },
  { code: "" },
  {
    code: "def softmax(logits, t=1.0):",
    note: "Defines a function that turns raw scores into probabilities. t is the temperature, defaulting to 1.0.",
  },
  {
    code: "    z = np.array(logits) / t",
    note: "Divides every score by the temperature. A small t widens the gaps between scores; a large t shrinks them.",
  },
  {
    code: "    z = z - z.max()",
    note: "Subtracts the largest score. This does not change the result, but stops np.exp from overflowing on big numbers.",
  },
  {
    code: "    e = np.exp(z)",
    note: "Raises e to each score. Every value becomes positive and bigger scores grow much faster.",
  },
  {
    code: "    return e / e.sum()",
    note: "Divides by the total so all values add up to 1. These are the probabilities.",
  },
  { code: "" },
  {
    code: "print(softmax([4.0, 3.3, 3.0], t=0.5))",
    note: "Calls the function with three scores at t = 0.5. Expect the first word to take most of the probability.",
  },
];

const highlight = (code: string) =>
  code.split(/(\b(?:def|import|as|return|print)\b|\d+\.\d+)/).map((part, i) => {
    if (/^\d/.test(part)) return <span key={i} className="text-success">{part}</span>;
    if (part === "print") return <span key={i} className="text-warning">{part}</span>;
    return i % 2 ? <span key={i} className="font-bold text-cobalt-600">{part}</span> : part;
  });

export function InlineAi() {
  const [selected, setSelected] = useState(3);
  const [ran, setRan] = useState(false);

  return (
    <Window
      title="Coding Sandbox · softmax.ipynb"
      status={
        <Button size="sm" onClick={() => setRan(true)}>
          <Play aria-hidden="true" className="size-3 fill-current" />
          Run
        </Button>
      }
    >
      <div className="p-4 sm:p-5">
        <p className="mb-3 text-[13px] text-muted-foreground">Select a line to ask Inline AI about it.</p>
        <div className="overflow-x-auto rounded-lg border bg-background py-2 font-mono text-[12.5px] leading-[1.9]">
          {CODE.map(({ code, note }, i) => (
            <div key={i}>
              <button
                type="button"
                disabled={!note}
                aria-pressed={note ? selected === i : undefined}
                onClick={() => setSelected(i)}
                className="group flex w-full min-w-max items-center gap-4 px-3 text-left transition-colors duration-fast -outline-offset-2 enabled:hover:bg-ice/60 aria-pressed:bg-cobalt-500/10"
              >
                <span aria-hidden="true" className="w-4 text-right text-muted-foreground select-none">
                  {i + 1}
                </span>
                <span className="rounded-[3px] whitespace-pre group-aria-pressed:bg-sky/50">{code ? highlight(code) : " "}</span>
              </button>
              {selected === i && (
                <div className="mx-3 my-2 max-w-[520px] animate-in rounded-lg border border-cobalt-200 bg-card p-3 font-sans text-[13px] leading-[1.6] shadow-lg duration-base fade-in-0 slide-in-from-top-1">
                  <p className="label-mono mb-1 flex items-center gap-1.5 text-cobalt-600">
                    <Sparkles aria-hidden="true" className="size-3" />
                    Inline AI
                  </p>
                  <p>{note}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 rounded-lg border px-3 py-2 font-mono text-xs tabular-nums">
          <span className="text-muted-foreground">out › </span>
          {ran ? "[0.72362448 0.1784436 0.09793192]" : "press Run to execute this cell"}
        </p>
      </div>
    </Window>
  );
}
