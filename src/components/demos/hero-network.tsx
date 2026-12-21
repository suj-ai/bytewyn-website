"use client";

import { useEffect, useState } from "react";

const INPUTS = ["the", "cat", "sat", "on"];
const OUTPUTS = ["mat", "sofa", "moon"];
/** How strongly each input word supports each output word. */
const OUTPUT_WEIGHTS = [
  [0.3, 1.2, 0.6, 1.0],
  [0.1, 0.8, 0.9, 0.4],
  [0.9, 0.0, 0.0, 0.2],
];
const AUTOPLAY = [1, 1, 3, 3, 0, 0];

const spread = (count: number, from: number, to: number) =>
  Array.from({ length: count }, (_, i) => from + (i * (to - from)) / (count - 1));
const X = [52, 196, 300, 400];
const Y = [spread(4, 120, 360), spread(6, 72, 408), spread(5, 100, 380), spread(3, 160, 320)];

/** Fixed pseudo-random weights from -1 to 1, the same on the server and in the browser. */
const weight = (a: number, b: number, c: number) => {
  const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};
const WEIGHTS = [0, 1].map((layer) =>
  Y[layer].map((_, i) => Y[layer + 1].map((__, j) => weight(layer + 1, i + 1, j + 1))),
);

function activate(input: number[], weights: number[][]) {
  const sums = weights[0].map((_, j) =>
    Math.max(0, input.reduce((sum, value, i) => sum + value * weights[i][j], 0) + 0.25),
  );
  const largest = Math.max(1, ...sums);
  return sums.map((value) => value / largest);
}

function forward(on: boolean[]) {
  const input = on.map(Number);
  const first = activate(input, WEIGHTS[0]);
  const second = activate(first, WEIGHTS[1]);
  const scores = OUTPUT_WEIGHTS.map((row) => Math.exp(row.reduce((sum, w, i) => sum + w * input[i], 0)));
  const total = scores.reduce((sum, score) => sum + score, 0);
  return [input, first, second, scores.map((score) => score / total)];
}

const percent = (value: number) => Math.round(value * 100);
/** Rounded, so server and browser print the same attribute. */
const round = (value: number) => Number(value.toFixed(2));

function connections(activity: number[][]) {
  return [0, 1, 2].flatMap((layer) =>
    Y[layer].flatMap((y1, i) =>
      Y[layer + 1].map((y2, j) => ({
        id: `${layer}-${i}-${j}`,
        layer,
        x1: X[layer] + (layer === 0 ? 36 : 10),
        y1,
        x2: X[layer + 1] - (layer === 2 ? 14 : 10),
        y2,
        strength: round(
          layer < 2
            ? activity[layer][i] * Math.abs(WEIGHTS[layer][i][j])
            : Math.min(1, activity[2][i] * activity[3][j] * 1.4),
        ),
        positive: layer === 2 || WEIGHTS[layer][i][j] > 0,
      })),
    ),
  );
}

type State = { on: boolean[]; message?: string };

function flip({ on }: State, index: number): State {
  const next = on.map((value, i) => (i === index ? !value : value));
  const [before, after] = [on, next].map((words) => percent(forward(words)[3][0]));
  const verb = next[index] ? "Adding" : "Removing";
  return { on: next, message: `${verb} “${INPUTS[index]}” moved “mat” from ${before}% to ${after}%.` };
}

export function HeroNetwork() {
  const [state, setState] = useState<State>({ on: [true, true, true, true] });
  const [touched, setTouched] = useState(false);
  const activity = forward(state.on);
  const edges = connections(activity);
  const pulses = edges.filter((edge) => edge.strength > 0.42).slice(0, 26);
  const best = Math.max(...activity[3]);

  // Plays by itself until someone takes over.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    const timer = setInterval(() => {
      if (document.hidden) return;
      const index = AUTOPLAY[step++ % AUTOPLAY.length];
      setState((current) => flip(current, index));
    }, 2600);
    return () => clearInterval(timer);
  }, [touched]);

  const toggle = (index: number) => {
    setTouched(true);
    setState((current) => flip(current, index));
  };

  return (
    <div className="mx-auto w-full max-w-[560px]">
          <svg
            viewBox="0 0 520 480"
            role="group"
            aria-label="A small neural network that predicts the word after “the cat sat on”"
            className="block w-full font-mono"
          >
            {edges.map((edge) => (
              <line
                key={edge.id}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                pathLength={1}
                strokeDasharray={1}
                strokeLinecap="round"
                className={`animate-draw transition-[opacity,stroke-width] duration-500 ${edge.positive ? "stroke-cobalt-500" : "stroke-sky"}`}
                style={{
                  opacity: round(0.08 + 0.7 * edge.strength),
                  strokeWidth: round(0.8 + 2.2 * edge.strength),
                  animationDelay: `${300 + edge.layer * 250}ms`,
                }}
              />
            ))}

            <g aria-hidden="true" className="motion-reduce:hidden">
              {pulses.map((edge, index) => (
                <rect
                  key={`${edge.id}-${state.on.join()}`}
                  x={-3}
                  y={-3}
                  width={6}
                  height={6}
                  rx={1.5}
                  className="animate-travel fill-navy"
                  style={
                    {
                      "--from": `translate(${edge.x1}px, ${edge.y1}px)`,
                      "--to": `translate(${edge.x2}px, ${edge.y2}px)`,
                      animationDelay: `${600 + edge.layer * 450 + (index % 6) * 120}ms`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </g>

            {INPUTS.map((word, i) => {
              const on = state.on[i];
              return (
                <g
                  key={word}
                  role="button"
                  tabIndex={0}
                  aria-pressed={on}
                  aria-label={`Input word: ${word}`}
                  onClick={() => toggle(i)}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    toggle(i);
                  }}
                  className="animate-drop cursor-pointer rounded-md"
                  style={{ animationDelay: `${200 + i * 80}ms` }}
                >
                  <rect x={X[0] - 33} y={Y[0][i] - 14} width={72} height={34} rx={10} className={on ? "fill-sky" : "fill-ice"} />
                  <rect
                    x={X[0] - 36}
                    y={Y[0][i] - 17}
                    width={72}
                    height={34}
                    rx={10}
                    className={`transition-[fill] duration-base ${on ? "fill-cobalt-500 stroke-cobalt-500" : "fill-white stroke-mist"}`}
                  />
                  <text
                    x={X[0]}
                    y={Y[0][i] + 5}
                    textAnchor="middle"
                    className={`text-[15px] font-bold ${on ? "fill-white" : "fill-muted-foreground line-through"}`}
                  >
                    {word}
                  </text>
                </g>
              );
            })}

            <g aria-hidden="true">
              {[1, 2].map((layer) =>
                Y[layer].map((y, i) => (
                  <g
                    key={`${layer}-${i}`}
                    className="animate-drop"
                    style={{ animationDelay: `${300 + layer * 150 + i * 50}ms` }}
                  >
                    <rect x={X[layer] - 7} y={y - 7} width={20} height={20} rx={5} className="fill-ice" />
                    <rect x={X[layer] - 10} y={y - 10} width={20} height={20} rx={5} className="fill-white stroke-mist" />
                    <rect
                      x={X[layer] - 10}
                      y={y - 10}
                      width={20}
                      height={20}
                      rx={5}
                      className="fill-cobalt-500 transition-opacity duration-500"
                      style={{ opacity: round(activity[layer][i]) }}
                    />
                  </g>
                )),
              )}
            </g>

            {OUTPUTS.map((word, j) => {
              const probability = activity[3][j];
              const y = Y[3][j];
              const top = probability === best;
              return (
                <g key={word} className="animate-drop" style={{ animationDelay: `${750 + j * 80}ms` }}>
                  <rect x={X[3] - 11} y={y - 11} width={28} height={28} rx={7} className="fill-sky" />
                  <rect
                    x={X[3] - 14}
                    y={y - 14}
                    width={28}
                    height={28}
                    rx={7}
                    className={`transition-[fill] duration-base ${top ? "fill-navy stroke-navy" : "fill-white stroke-mist"}`}
                  />
                  <text x={X[3] + 24} y={y - 2} className="fill-foreground text-[14px] font-bold">
                    {word}
                  </text>
                  <text x={X[3] + 24} y={y + 15} className="fill-muted-foreground text-[12px] tabular-nums">
                    {percent(probability)}%
                  </text>
                  <rect x={X[3] + 62} y={y + 7} width={34} height={5} rx={2.5} className="fill-skeleton" />
                  <rect
                    x={X[3] + 62}
                    y={y + 7}
                    width={34}
                    height={5}
                    rx={2.5}
                    className="fill-cobalt-500 transition-transform duration-500 ease-out-quint"
                    style={{ transform: `scaleX(${round(probability)})`, transformBox: "fill-box" }}
                  />
                </g>
              );
            })}

            {[
              ["Input", X[0]],
              ["Hidden", X[1]],
              ["Hidden", X[2]],
              ["Next word", X[3] + 20],
            ].map(([label, x]) => (
              <text key={x} x={x} y={458} textAnchor="middle" className="fill-muted-foreground text-[11px] tracking-widest uppercase">
                {label}
              </text>
            ))}
          </svg>
      {/* Screen readers still hear what each tap changed. */}
      <p aria-live={touched ? "polite" : "off"} className="sr-only">
        {state.message ?? "Tap a word to switch it off and watch the prediction change."}
      </p>
    </div>
  );
}
