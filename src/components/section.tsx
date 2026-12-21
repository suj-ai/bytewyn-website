import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

const tones = {
  paper: "",
  white: "border-y bg-card",
  tint: "bg-cobalt-50",
  navy: "dark bg-navy text-foreground",
};

export function Section({
  tone = "paper",
  id,
  className,
  children,
}: {
  tone?: keyof typeof tones;
  id?: string;
  /** Classes for the inner container. */
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("relative py-20 lg:py-28", tones[tone])}>
      {tone === "navy" && <div aria-hidden="true" className="absolute inset-0 bg-brand-grid" />}
      <div className={cn("shell relative", className)}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="label-mono flex items-center gap-2 text-cobalt-600 dark:text-sky">
      <span aria-hidden="true" className="size-2 shrink-0 rounded-[2px] bg-navy dark:bg-sky" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  className,
}: {
  eyebrow: string;
  /** A line break in the title is kept. */
  title: string;
  lede?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 whitespace-pre-line">{title}</h2>
      {lede && <p className="mt-5 max-w-[62ch] leading-[1.7] text-muted-foreground md:text-lg">{lede}</p>}
    </Reveal>
  );
}
