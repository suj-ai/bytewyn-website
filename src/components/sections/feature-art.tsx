import type { FeatureId } from "@/content/codebox";

const grow = (index: number, height: number) =>
  ({ height: `${height}%`, "--i": index }) as React.CSSProperties;

/** Small drawings for the feature cards. Decorative: each card's text carries the meaning. */
const art: Partial<Record<FeatureId, React.ReactNode>> = {
  board: (
    <svg viewBox="0 0 320 170" className="w-full font-mono">
      <rect x="1" y="1" width="318" height="168" rx="14" className="fill-background stroke-ice" />
      <rect x="16" y="16" width="120" height="70" rx="8" className="fill-cobalt-50" />
      <rect x="28" y="30" width="60" height="6" rx="3" className="fill-navy" />
      <rect x="28" y="44" width="90" height="5" rx="2.5" className="fill-cobalt-200" />
      <rect x="28" y="56" width="74" height="5" rx="2.5" className="fill-cobalt-200" />
      <path
        d="M160 120 C 190 40, 240 40, 300 70"
        pathLength={1}
        strokeWidth="3"
        strokeLinecap="round"
        className="reveal-draw fill-none stroke-cobalt-500"
      />
      {[[170, 102], [215, 64], [290, 65]].map(([x, y]) => (
        <rect key={x} x={x - 6} y={y - 6} width="12" height="12" rx="3" className="fill-navy" />
      ))}
      <rect x="20" y="108" width="120" height="50" rx="10" className="fill-sky" />
      <rect x="16" y="104" width="120" height="50" rx="10" className="fill-cobalt-500" />
      <text x="28" y="128" className="fill-white text-[10px] font-bold">TRIGGER @ 04:12</text>
      <text x="28" y="142" className="fill-ice text-[8px]">perceptron.component</text>
    </svg>
  ),
  interactive: (
    <div className="space-y-3">
      {[70, 35, 85].map((width, i) => (
        <div key={width} className="h-2 overflow-hidden rounded-full bg-skeleton">
          <div
            className="h-2 origin-left animate-breathe rounded-full bg-cobalt-500"
            style={{ width: `${width}%`, "--low": 0.6 + i * 0.1, animationDuration: `${4 + i}s` } as React.CSSProperties}
          />
        </div>
      ))}
    </div>
  ),
  bot: (
    <div className="space-y-1.5 text-xs">
      <div className="ml-auto w-fit rounded-md rounded-br-[3px] bg-navy px-2.5 py-1.5 text-white">Why this output?</div>
      <div className="w-fit rounded-md rounded-tl-[3px] bg-cobalt-50 px-2.5 py-1.5">In this component, the weight…</div>
    </div>
  ),
  sandbox: (
    <div className="space-y-1.5 font-mono text-[11px] *:rounded-sm *:border *:bg-background *:px-2.5 *:py-1.5">
      <div><span className="text-cobalt-600">[1]</span> model.fit(x, y)</div>
      <div><span className="text-cobalt-600">[2]</span> loss <span className="text-success">0.0821</span></div>
    </div>
  ),
  inline: (
    <div className="rounded-md border bg-background p-2.5 font-mono text-[11.5px]">
      <div>for x in batch:</div>
      <div className="pl-4"><span className="rounded-[3px] bg-sky/60 px-0.5">loss.backward()</span></div>
      <div className="mt-2 w-fit rounded-sm border border-cobalt-200 bg-card px-2 py-1 font-sans">
        Computes gradients for every weight
      </div>
    </div>
  ),
  community: (
    <div className="flex items-center">
      {["bg-cobalt-500", "bg-navy", "bg-cobalt-700", "bg-cobalt-600"].map((color, i) => (
        <span
          key={color}
          className={`-ml-2 grid size-9 place-items-center rounded-full border-2 border-card font-display text-xs font-bold text-white first:ml-0 ${color}`}
        >
          {"AKSR"[i]}
        </span>
      ))}
      <span className="ml-3 truncate font-mono text-[11px] text-muted-foreground">#ai-foundations</span>
    </div>
  ),
  languages: (
    <div className="flex gap-1.5 text-[13px] font-semibold *:rounded-sm *:px-2 *:py-1">
      <span className="bg-cobalt-500 text-white">EN</span>
      <span lang="ta" className="border">த</span>
      <span lang="hi" className="border">हि</span>
    </div>
  ),
  monetise: (
    <div className="flex flex-wrap gap-1.5">
      {["Self-paced", "Cohort", "Live", "Institutional", "Free", "Paid"].map((label, i) => (
        <span key={label} className={`label-mono rounded-xs px-2 py-1 ${i === 1 ? "bg-navy text-white" : "bg-cobalt-50 text-cobalt-700"}`}>
          {label}
        </span>
      ))}
    </div>
  ),
  analytics: (
    <div className="flex h-16 items-end gap-1.5">
      {[30, 48, 40, 62, 55, 74, 66, 82, 78, 90, 84, 96].map((height, i) => (
        <span
          key={i}
          style={grow(i, height)}
          className={`reveal-grow flex-1 rounded-xs ${i === 11 ? "bg-navy" : "bg-cobalt-500"}`}
        />
      ))}
    </div>
  ),
};

export function FeatureArt({ id, className }: { id: FeatureId; className?: string }) {
  if (!art[id]) return null;
  return (
    <div aria-hidden="true" className={className}>
      {art[id]}
    </div>
  );
}
