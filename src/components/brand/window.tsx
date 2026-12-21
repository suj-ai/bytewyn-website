import { cn } from "@/lib/utils";

/** App window frame for the product demos. Inside a `dark` section it takes the navy surface tokens. */
export function Window({
  title,
  status,
  className,
  children,
}: {
  title: string;
  status?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xl", className)}>
      <div className="flex min-h-13 items-center gap-x-3 border-b px-4 py-2">
        <WindowDots />
        <span className="label-mono min-w-0 truncate text-muted-foreground">{title}</span>
        {status && <span className="ml-auto shrink-0">{status}</span>}
      </div>
      {children}
    </div>
  );
}

export function WindowDots() {
  return (
    <span aria-hidden="true" className="flex shrink-0 gap-1.5 *:size-2.5 *:rounded-[3px]">
      <span className="bg-ice dark:bg-border" />
      <span className="bg-ice dark:bg-border" />
      <span className="bg-cobalt-500" />
    </span>
  );
}

export function LiveDot({ tone = "success", children }: { tone?: "success" | "destructive"; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tabular-nums",
        tone === "success" ? "text-success" : "text-destructive",
      )}
    >
      <span aria-hidden="true" className="size-1.5 animate-beat rounded-full bg-current" />
      {children}
    </span>
  );
}
