import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge — status and curriculum tags. `tag` uses the brand's JetBrains Mono
 * caps treatment (12px, +0.06em). Tinted variants keep text ≥ 4.5:1.
 */
export const badgeVariants = cva(
  [
    "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap rounded-full border px-2.5 py-0.5",
    "text-xs font-semibold tabular-nums leading-5 transition-colors duration-fast",
    "[&>svg]:pointer-events-none [&>svg]:size-3",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  ],
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-brand-ice text-brand-navy dark:bg-secondary dark:text-secondary-foreground",
        outline: "border-border-strong text-foreground",
        success: "border-success/25 bg-success/10 text-success",
        warning: "border-warning/25 bg-warning/10 text-warning",
        destructive: "border-destructive/25 bg-destructive/10 text-destructive",
        info: "border-info/25 bg-info/10 text-info",
        navy: "border-transparent bg-brand-navy text-brand-sky dark:bg-brand-sky dark:text-brand-navy",
        tag: "rounded-md border-transparent bg-brand-ice px-2 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.06em] text-brand-navy dark:bg-secondary dark:text-secondary-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

export function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"
  return <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}
