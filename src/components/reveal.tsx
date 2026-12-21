import { cn } from "@/lib/utils";

type Tag = "div" | "li" | "section";

/** Fades content up when it scrolls into view. See `[data-reveal]` in globals.css. */
export function Reveal({
  as: Component = "div",
  delay = 0,
  className,
  children,
  ...props
}: {
  as?: Tag;
  /** Milliseconds, to stagger siblings. */
  delay?: number;
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <Component
      data-reveal=""
      className={cn(className)}
      style={delay ? ({ "--delay": `${delay}ms` } as React.CSSProperties) : undefined}
      {...props}
    >
      {children}
    </Component>
  );
}
