/**
 * Bytewyn — Tailwind config (loaded from globals.css via `@config`).
 *
 * Colours, radii, fonts and shadows live as CSS variables in
 * src/styles/globals.css (`@theme inline`), so light/dark swap at runtime.
 * This file holds the parts that are easier to share with TypeScript:
 * motion keyframes, named animations, timing functions and durations.
 * Every keyframe animates only transform / opacity / clip-path.
 */
import type { Config } from "tailwindcss"

export const motionTokens = {
  ease: {
    "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
    "out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
    "in-out-snappy": "cubic-bezier(0.65, 0, 0.35, 1)",
    standard: "cubic-bezier(0.4, 0, 0.2, 1)",
    emphasis: "cubic-bezier(0.2, 0.8, 0.2, 1)",
  },
  duration: {
    instant: "100ms",
    fast: "150ms",
    base: "200ms",
    moderate: "220ms",
    overlay: "260ms",
    drawer: "320ms",
    loader: "1600ms",
  },
} as const

const config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      transitionTimingFunction: motionTokens.ease,
      transitionDuration: motionTokens.duration,
      keyframes: {
        // Skeleton sweep (brand: Ice, left → right, 1.4 s)
        "bw-shimmer": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        // Two-speed spinner: outer turns steadily, inner arc surges
        "bw-spin": {
          to: { transform: "rotate(360deg)" },
        },
        "bw-spin-surge": {
          "0%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(200deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        // Error feedback: small, decaying, horizontal only
        "bw-shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-4px)" },
          "40%": { transform: "translateX(3px)" },
          "60%": { transform: "translateX(-2px)" },
          "80%": { transform: "translateX(1px)" },
        },
        // Layered Byte loader: the offset layer lifts ½X, the byte rises
        "bw-layer-lift": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "35%, 50%": { transform: "translate(4px, 4px)" },
        },
        "bw-byte-bob": {
          "0%, 100%": { transform: "translateY(0)" },
          "35%, 50%": { transform: "translateY(-3px)" },
        },
        "bw-byte-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        // Splash intro (brand: 1.6 s — letter, wordmark, layer, byte)
        "bw-pop-in": {
          from: { opacity: "0", transform: "scale(0.92)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "bw-drop-in": {
          from: { opacity: "0", transform: "translateY(-14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "bw-slide-in": {
          from: { opacity: "0", transform: "translateX(-8px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "bw-lift-in": {
          from: { transform: "translate(-4px, -4px)" },
          to: { transform: "translate(0, 0)" },
        },
        // Indeterminate progress sweep with the byte as its leading edge
        "bw-indeterminate": {
          "0%": { transform: "translateX(-100%) scaleX(0.4)" },
          "60%": { transform: "translateX(60%) scaleX(0.6)" },
          "100%": { transform: "translateX(200%) scaleX(0.4)" },
        },
        // Success check reveal (clip-path wipe, no stroke-dash paint)
        "bw-check-reveal": {
          from: { clipPath: "inset(0 100% 0 0)" },
          to: { clipPath: "inset(0 0 0 0)" },
        },
      },
      animation: {
        "bw-shimmer": "bw-shimmer 1.4s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        "bw-spin": "bw-spin 1.1s linear infinite",
        "bw-spin-surge": "bw-spin-surge 0.9s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        "bw-shake": "bw-shake 360ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "bw-layer-lift": "bw-layer-lift 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite",
        "bw-byte-bob": "bw-byte-bob 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite",
        "bw-byte-blink": "bw-byte-blink 1.2s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        "bw-pop-in": "bw-pop-in 500ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "bw-drop-in": "bw-drop-in 600ms cubic-bezier(0.2, 0.8, 0.2, 1) 950ms both",
        "bw-slide-in": "bw-slide-in 600ms cubic-bezier(0.2, 0.8, 0.2, 1) 550ms both",
        "bw-lift-in": "bw-lift-in 1000ms cubic-bezier(0.2, 0.8, 0.2, 1) 250ms both",
        "bw-indeterminate": "bw-indeterminate 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        "bw-check-reveal": "bw-check-reveal 320ms cubic-bezier(0.16, 1, 0.3, 1) 60ms both",
      },
    },
  },
} satisfies Config

export default config
