"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { ease, usePrefersReducedMotion } from "@/lib/motion"
import {
  BYTE,
  B_LOWER_BOWL,
  B_STEM,
  B_UPPER_BOWL,
  LAYER_OFFSET,
  LOCKUP_VIEWBOX,
  MARK_VIEWBOX,
  WORDMARK_PATH,
} from "@/components/loaders/brand-geometry"

function LetterB(props: React.ComponentProps<"g">) {
  return (
    <g {...props}>
      <rect {...B_STEM} />
      <path fillRule="evenodd" d={B_UPPER_BOWL} />
      <path fillRule="evenodd" d={B_LOWER_BOWL} />
    </g>
  )
}

/**
 * Static Layered Byte mark bound to theme tokens
 * (--mark-letter / --mark-layer / --mark-byte swap for dark mode).
 */
export function BrandMark({
  className,
  simplified = false,
  title = "Bytewyn",
  ...props
}: React.ComponentProps<"svg"> & { simplified?: boolean; title?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} role="img" aria-label={title} className={className} {...props}>
      {!simplified && (
        <g fill="var(--mark-layer)" transform={`translate(${LAYER_OFFSET} ${LAYER_OFFSET})`}>
          <LetterB />
        </g>
      )}
      <LetterB fill="var(--mark-letter)" />
      <rect {...BYTE} fill="var(--mark-byte)" />
    </svg>
  )
}

const SIZES = { sm: 16, md: 24, lg: 40, xl: 64 } as const
export type BrandLoaderSize = keyof typeof SIZES

/**
 * <BrandLoader> — the brand's "layer lift": the sky layer lifts ½X off the
 * letter and the byte rises, on a 1.6s loop (transform only).
 *  - sm (16px): simplified per brand small-size rule — no offset layer; the
 *    byte blinks instead.
 *  - Reduced motion: the resting mark, no loop.
 */
export function BrandLoader({
  size = "md",
  label = "Loading",
  className,
}: {
  size?: BrandLoaderSize
  label?: string
  className?: string
}) {
  const reduced = usePrefersReducedMotion()
  const px = SIZES[size]
  const simplified = size === "sm"

  return (
    <span role="status" aria-label={label} data-slot="brand-loader" className={cn("inline-grid shrink-0 place-items-center", className)}>
      <svg viewBox={MARK_VIEWBOX} width={px} height={px} aria-hidden="true" className="overflow-visible">
        {!simplified && (
          <g
            fill="var(--mark-layer)"
            className={reduced ? undefined : "animate-bw-layer-lift"}
            style={reduced ? { transform: `translate(${LAYER_OFFSET}px, ${LAYER_OFFSET}px)` } : undefined}
          >
            <LetterB />
          </g>
        )}
        <LetterB fill="var(--mark-letter)" />
        <rect
          {...BYTE}
          fill="var(--mark-byte)"
          className={reduced ? undefined : simplified ? "animate-bw-byte-blink" : "animate-bw-byte-bob"}
        />
      </svg>
    </span>
  )
}

/**
 * <BrandSplash> — full-screen launch splash on Electric Cobalt.
 * Brand intro (1.6s): letter pops (0–0.5s), wordmark slides in (0.55s),
 * layer lifts ½X (0.25–1.25s), byte drops in last (0.95s); then a hairline
 * indeterminate bar until `open` turns false, when it fades out (320ms).
 */
export function BrandSplash({ open, label = "Loading Bytewyn" }: { open: boolean; label?: string }) {
  const reduced = usePrefersReducedMotion()
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="splash"
          role="status"
          aria-live="polite"
          aria-label={label}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: ease.outExpo } }}
          className="fixed inset-0 z-[100] grid place-items-center bg-brand-cobalt"
        >
          <div className="flex w-[min(440px,76vw)] flex-col items-center gap-10">
            <svg viewBox={LOCKUP_VIEWBOX} className="h-auto w-full overflow-visible" aria-hidden="true">
              <g fill="#93B8FF" className={reduced ? undefined : "animate-bw-lift-in"}>
                <g transform={`translate(${LAYER_OFFSET} ${LAYER_OFFSET})`}>
                  <LetterB />
                </g>
              </g>
              <g fill="#FFFFFF" className={reduced ? undefined : "animate-bw-pop-in"} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                <LetterB />
              </g>
              <rect {...BYTE} fill="#DCE8FF" className={reduced ? undefined : "animate-bw-drop-in"} />
              <path fill="#FFFFFF" d={WORDMARK_PATH} className={reduced ? undefined : "animate-bw-slide-in"} />
            </svg>
            <div className="relative h-0.5 w-40 overflow-hidden rounded-full bg-white/20">
              <div className={cn("absolute inset-y-0 left-0 w-1/2 rounded-full bg-white", !reduced && "animate-bw-indeterminate")} />
            </div>
            <span className="sr-only">{label}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
