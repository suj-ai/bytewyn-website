import { cn } from "@/lib/utils";

/**
 * A measuring scale for cards. It rests as faint ticks and measures out to `value` of `units`, with
 * its reading, when the nearest `group` is hovered, focused or `data-active`. See `.ruler` in globals.css.
 * Decorative: the reading repeats what the card says, so screen readers skip it.
 */
export function Ruler({
  value,
  units,
  reading,
  tone = "default",
  className,
}: {
  value: number;
  units: number;
  reading: string;
  /** `light` for cards that turn cobalt when active. */
  tone?: "default" | "light";
  className?: string;
}) {
  // Fewer units get more minor ticks between them, so every scale reads about as dense.
  const minor = Math.max(1, Math.round(12 / units));
  return (
    <span
      aria-hidden="true"
      data-tone={tone}
      className={cn("ruler", className)}
      style={{ "--value": value, "--units": units, "--minor": minor } as React.CSSProperties}
    >
      <span className="ruler-scale" />
      <span className="ruler-reading">{reading}</span>
    </span>
  );
}
