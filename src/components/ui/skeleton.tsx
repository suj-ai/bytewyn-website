import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Skeleton — Ice-tinted block with a GPU shimmer (translateX on ::after).
 * Under reduced motion the sweep stops and a still tint remains.
 */
export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="skeleton" aria-hidden="true" className={cn("shimmer rounded-md bg-skeleton", className)} {...props} />
}
