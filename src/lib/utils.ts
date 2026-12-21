import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * tailwind-merge needs to know about the custom utilities so that, e.g.,
 * `ease-out-expo` and `ease-standard` override each other instead of stacking.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      ease: [{ ease: ["out-expo", "out-quint", "in-out-snappy", "standard", "emphasis"] }],
      shadow: [{ shadow: ["hairline", "xs", "sm", "md", "lg", "xl"] }],
      "font-family": [{ font: ["display", "sans", "mono"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Read a CSS custom property from :root (or a given element). */
export function readCssVar(name: string, el: Element = document.documentElement) {
  return getComputedStyle(el).getPropertyValue(name).trim()
}

/**
 * Resolve any CSS colour (hex, rgb(), oklch(), named…) to [r, g, b, a] in 0–1,
 * by letting the browser paint it. Used to bind Lottie fills to tokens.
 */
export function cssColorToRgba(color: string): [number, number, number, number] {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) return [0, 0, 0, 1]
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = "#000"
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255, a / 255]
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
