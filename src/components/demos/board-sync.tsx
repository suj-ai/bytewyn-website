"use client";

import { Image as ImageIcon, MousePointer2, Presentation, Shapes, Type, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { LiveDot, Window } from "@/components/brand/window";
import { Button } from "@/components/ui/button";
import { Control } from "./temperature-lab";

const LENGTH = 720;
const START_WEIGHT = 0.25;
const TOOLS = [Presentation, MousePointer2, Shapes, Type, ImageIcon];
const clock = (seconds: number) =>
  [Math.floor(seconds / 60), seconds % 60].map((part) => String(part).padStart(2, "0")).join(":");

export function BoardSync() {
  const [sent, setSent] = useState(false);
  const [time, setTime] = useState(232);
  const [weight, setWeight] = useState(START_WEIGHT);

  useEffect(() => {
    const timer = setInterval(() => setTime((t) => (t >= LENGTH ? 200 : t + 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
      <Window title="ByteWyn Board · educator" status={<LiveDot tone="destructive">Rec {clock(time)}</LiveDot>}>
        <div className="grid grid-cols-[44px_1fr]">
          <div aria-hidden="true" className="flex flex-col items-center gap-2 border-r py-4">
            {TOOLS.map((Tool, i) => (
              <span
                key={i}
                className={`grid size-8 place-items-center rounded-sm ${i === 2 ? "bg-cobalt-500 text-white" : "text-muted-foreground"}`}
              >
                <Tool className="size-4" />
              </span>
            ))}
          </div>
          <div className="min-h-[300px] bg-brand-grid p-5">
            <p className="label-mono text-sky">Lesson 1.4 · Drawing a decision line</p>
            <svg viewBox="0 0 300 150" aria-hidden="true" className="mt-4 w-full">
              <path
                d="M20 130 C 90 120, 140 40, 280 20"
                pathLength={1}
                strokeWidth={2}
                className="reveal-draw fill-none stroke-sky"
              />
              {[[50, 40], [80, 60], [110, 30], [190, 120], [230, 100], [250, 130]].map(([x, y], i) => (
                <rect key={i} x={x} y={y} width={12} height={12} rx={3} className={i < 3 ? "fill-cobalt-500" : "fill-white"} />
              ))}
              <text x={160} y={80} className="fill-mist font-mono text-[11px]">
                w · x + b = 0
              </text>
            </svg>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button
                onClick={() => setSent(true)}
                disabled={sent}
                className="shadow-[4px_4px_0_var(--cobalt-700)]"
              >
                <Zap aria-hidden="true" />
                {sent ? "Component sent to learners" : "Trigger component now"}
              </Button>
              {sent && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSent(false);
                    setWeight(START_WEIGHT);
                  }}
                >
                  Reset
                </Button>
              )}
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="border-t px-5 py-3.5">
          <div className="relative h-1 rounded-full bg-border">
            <div
              className="absolute inset-0 origin-left rounded-full bg-cobalt-500 transition-transform duration-1000 ease-linear"
              style={{ transform: `scaleX(${(time / LENGTH).toFixed(4)})` }}
            />
            <span className="absolute -top-1 left-[35%] size-3 rounded-[3px] bg-sky" />
          </div>
        </div>
      </Window>

      <Window
        title="Learner Box · learner"
        status={<span className="font-mono text-[10px] text-muted-foreground">{sent ? "synced" : "watching"}</span>}
      >
        <div className="min-h-[360px] p-5">
          <div className="flex aspect-video items-center justify-center rounded-lg border bg-background font-mono text-xs text-muted-foreground tabular-nums">
            Lesson video · {clock(time)}
          </div>
          <div aria-live="polite">
            {sent ? (
              <div className="mt-4 animate-in rounded-xl border border-cobalt-500 bg-popover p-4 duration-500 ease-out-expo fade-in-0 slide-in-from-bottom-8 zoom-in-95">
                <p className="mb-3 text-sm font-semibold">Try it: move the line to separate the classes</p>
                <Classifier weight={weight} onChange={setWeight} />
              </div>
            ) : (
              <p className="mt-6 text-sm leading-[1.6] text-muted-foreground">
                When the educator triggers a component, it opens here at that exact moment, and the
                learner can experiment with it on their own.
              </p>
            )}
          </div>
        </div>
      </Window>
    </div>
  );
}

/** x, y and class. Class 1 belongs above the line. */
const POINTS = [[20, 30, 1], [35, 18, 1], [28, 48, 1], [70, 75, 0], [82, 60, 0], [62, 88, 0], [48, 40, 1], [58, 66, 0]];

function Classifier({ weight, onChange }: { weight: number; onChange: (weight: number) => void }) {
  const line = (x: number) => 100 - x * weight;
  const correct = POINTS.filter(([x, y, group]) => y < line(x) === (group === 1)).length;
  return (
    <>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="w-full rounded-lg border bg-background">
        <line x1={0} y1={line(0)} x2={100} y2={line(100)} strokeWidth={1.2} strokeDasharray="3 2" className="stroke-sky" />
        {POINTS.map(([x, y, group]) => (
          <rect key={x} x={x - 3} y={y - 3} width={6} height={6} rx={1.5} className={group ? "fill-cobalt-500" : "fill-white"} />
        ))}
      </svg>
      <div className="mt-3">
        <Control label="Weight" value={weight} display={weight.toFixed(2)} min={0.2} max={2.2} step={0.01} onChange={onChange} />
      </div>
      <p className="mt-3 font-mono text-xs text-sky tabular-nums">{correct}/8 classified correctly</p>
    </>
  );
}
