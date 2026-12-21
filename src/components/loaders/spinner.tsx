"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { usePrefersReducedMotion } from "@/lib/motion"

/**
 * Brand ring spinner. Two nested rotations — a steady outer turn and an
 * eased inner surge — give the arc organic speed using transforms only.
 * Stroke follows `currentColor`, so it inherits the button/label colour.
 * Reduced motion: a still ¾ ring (the status text carries the meaning).
 */
export function Spinner({
  size = 16,
  strokeWidth,
  className,
  label = "Loading",
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { size?: number; strokeWidth?: number; label?: string }) {
  const reduced = usePrefersReducedMotion()
  const sw = strokeWidth ?? (size <= 16 ? 2.25 : size <= 24 ? 2.5 : 3)
  const r = 12 - sw / 2 - 0.5
  const c = 2 * Math.PI * r

  return (
    <span
      role="status"
      aria-label={label}
      data-slot="spinner"
      className={cn("relative inline-grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <span className={cn("absolute inset-0", !reduced && "animate-[bw-spin_1.6s_linear_infinite]")}>
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className={cn(!reduced && "animate-bw-spin-surge")}>
          <circle cx="12" cy="12" r={r} stroke="currentColor" strokeOpacity="0.22" strokeWidth={sw} />
          <circle
            cx="12"
            cy="12"
            r={r}
            stroke="currentColor"
            strokeWidth={sw}
            strokeLinecap="round"
            strokeDasharray={`${c * (reduced ? 0.75 : 0.28)} ${c}`}
            transform="rotate(-90 12 12)"
          />
        </svg>
      </span>
    </span>
  )
}
