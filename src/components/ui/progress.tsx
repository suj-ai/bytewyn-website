"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Progress — the indicator moves with translateX (GPU) and eases each update
 * over 320ms ease-out-expo. `value={null}` shows the indeterminate sweep.
 */
export function Progress({
  className,
  value,
  tone = "primary",
  size = "default",
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & {
  tone?: "primary" | "success" | "warning" | "destructive"
  size?: "sm" | "default"
}) {
  const indeterminate = value === null || value === undefined
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      className={cn(
        "relative w-full overflow-hidden rounded-full bg-skeleton",
        size === "sm" ? "h-1" : "h-2",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full w-full flex-1 rounded-full",
          tone === "primary" && "bg-primary",
          tone === "success" && "bg-success",
          tone === "warning" && "bg-warning",
          tone === "destructive" && "bg-destructive",
          indeterminate
            ? "origin-left animate-bw-indeterminate"
            : "transition-transform duration-drawer ease-out-expo"
        )}
        style={indeterminate ? undefined : { transform: `translateX(-${100 - (value ?? 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}
