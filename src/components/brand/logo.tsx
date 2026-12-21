import {
  B_LOWER_BOWL,
  B_STEM,
  B_UPPER_BOWL,
  BYTE,
  LAYER_OFFSET,
  LOCKUP_VIEWBOX,
  WORDMARK_PATH,
} from "@/components/loaders/brand-geometry";

export function LetterB(props: React.ComponentProps<"g">) {
  return (
    <g {...props}>
      <rect {...B_STEM} />
      <path fillRule="evenodd" d={B_UPPER_BOWL} />
      <path fillRule="evenodd" d={B_LOWER_BOWL} />
    </g>
  );
}

/** The lockup with the brand intro: letter, wordmark, layer, then the byte. Colours follow the theme tokens. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox={LOCKUP_VIEWBOX} width={135} height={32} aria-hidden="true" className={className}>
      <g transform={`translate(${LAYER_OFFSET} ${LAYER_OFFSET})`}>
        <LetterB fill="var(--mark-layer)" className="animate-bw-lift-in" />
      </g>
      <LetterB fill="var(--mark-letter)" />
      <rect {...BYTE} fill="var(--mark-byte)" className="animate-bw-drop-in" />
      <path d={WORDMARK_PATH} fill="var(--foreground)" className="animate-bw-slide-in" />
    </svg>
  );
}
