"use client";

import { RotateCcw, Shuffle } from "lucide-react";
import { useState } from "react";
import { LiveDot, Window } from "@/components/brand/window";
import { Button } from "@/components/ui/button";

const TOKENS = [
  { word: "mat", score: 4.0 },
  { word: "sofa", score: 3.3 },
  { word: "floor", score: 3.0 },
  { word: "keyboard", score: 2.1 },
  { word: "roof", score: 1.6 },
  { word: "moon", score: 0.4 },
];
const START = { temperature: 0.7, topK: 6 };

/** Softmax with temperature over the top-k words. TOKENS is already sorted by score. */
function probabilities(temperature: number, topK: number) {
  const weights = TOKENS.map(({ score }, i) => (i < topK ? Math.exp(score / temperature) : 0));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight) => weight / total);
}

/** A word drawn at random according to its chance. */
function draw(chances: number[]) {
  let left = Math.random();
  return TOKENS[Math.max(0, chances.findIndex((p) => (left -= p) <= 0))].word;
}

function explain(temperature: number) {
  if (temperature < 0.4) return "Low temperature: the model almost always picks “mat”.";
  if (temperature > 1.3) return "High temperature: unlikely words get a real chance. Output becomes varied, sometimes odd.";
  return "Balanced: likely words lead, but there is room for variety.";
}

export function TemperatureLab() {
  const [{ temperature, topK }, setSettings] = useState(START);
  const [samples, setSamples] = useState<{ id: number; word: string }[]>([]);
  const chances = probabilities(temperature, topK);
  const entropy = chances.reduce((sum, p) => (p > 0 ? sum - p * Math.log2(p) : sum), 0);

  const sample = () => {
    const word = draw(chances);
    setSamples((previous) => [{ id: (previous[0]?.id ?? 0) + 1, word }, ...previous].slice(0, 8));
  };

  return (
    <Window title="Next-word prediction" status={<LiveDot>Live</LiveDot>}>
      <div className="grid md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6 border-b p-6 md:border-r md:border-b-0">
          <p className="font-display text-xl font-bold tracking-[-0.02em]">
            “The cat sat on the{" "}
            <span className="rounded-xs bg-ice px-1.5 text-cobalt-600">
              <span aria-hidden="true">___</span>
              <span className="sr-only">blank</span>
            </span>
            ”
          </p>
          <Control
            label="Temperature"
            value={temperature}
            display={temperature.toFixed(2)}
            min={0.1}
            max={2}
            step={0.05}
            onChange={(value) => setSettings({ temperature: value, topK })}
          />
          <Control
            label="Top-k"
            value={topK}
            display={String(topK)}
            min={1}
            max={6}
            step={1}
            onChange={(value) => setSettings({ temperature, topK: value })}
          />
          <div className="flex gap-2">
            <Button onClick={sample}>
              <Shuffle aria-hidden="true" />
              Sample a word
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Reset"
              onClick={() => {
                setSettings(START);
                setSamples([]);
              }}
            >
              <RotateCcw aria-hidden="true" />
            </Button>
          </div>
          <p aria-live="polite" className="flex min-h-14 flex-wrap content-start gap-1.5 font-mono text-xs">
            {samples.length === 0 ? (
              <span className="text-muted-foreground">Samples appear here</span>
            ) : (
              samples.map(({ id, word }) => (
                <span key={id} className="h-fit animate-in rounded-xs border bg-secondary px-2 py-0.5 fade-in-0 slide-in-from-top-1">
                  {word}
                </span>
              ))
            )}
          </p>
        </div>
        <div className="p-6">
          <div className="mb-4 flex items-end justify-between text-muted-foreground">
            <span className="label-mono">Probability</span>
            <span className="font-mono text-[11px]">
              entropy <span className="font-bold text-foreground tabular-nums">{entropy.toFixed(2)}</span> bits
            </span>
          </div>
          <ul className="space-y-3 font-mono text-[13px]">
            {TOKENS.map(({ word }, i) => (
              <li key={word} className="grid grid-cols-[76px_1fr_52px] items-center gap-3">
                <span>{word}</span>
                <span className="h-7 overflow-hidden rounded-sm bg-skeleton">
                  <span
                    className="block h-full origin-left rounded-sm bg-cobalt-500 transition-transform duration-drawer ease-out-quint"
                    style={{ transform: `scaleX(${chances[i].toFixed(4)})` }}
                  />
                </span>
                <span className="text-right font-bold tabular-nums">{(chances[i] * 100).toFixed(1)}%</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 min-h-11 text-[13px] leading-[1.6] text-muted-foreground">{explain(temperature)}</p>
        </div>
      </div>
    </Window>
  );
}

export function Control({
  label,
  display,
  onChange,
  ...range
}: {
  label: string;
  display: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="label-mono flex justify-between text-muted-foreground">
        {label} <span className="text-foreground tabular-nums">{display}</span>
      </span>
      <input
        type="range"
        className="byte-range mt-3"
        {...range}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
    </label>
  );
}
