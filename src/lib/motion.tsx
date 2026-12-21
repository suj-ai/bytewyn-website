"use client"

/**
 * Motion primitives shared by CSS and Framer Motion.
 *
 * Principles (Emil Kowalski):
 *  - ease-out for anything entering or responding to the user; never linear
 *  - micro-interactions 150–220ms, overlays/drawers 240–320ms
 *  - exits are faster than entrances
 *  - only transform / opacity / clip-path
 *  - CSS transitions for state changes (they are interruptible); keyframes
 *    only for loops and one-shots
 */
import * as React from "react"
import { MotionConfig, useReducedMotion, type Transition, type Variants } from "framer-motion"

export const ease = {
  outExpo: [0.16, 1, 0.3, 1],
  outQuint: [0.22, 1, 0.36, 1],
  inOutSnappy: [0.65, 0, 0.35, 1],
  standard: [0.4, 0, 0.2, 1],
  emphasis: [0.2, 0.8, 0.2, 1],
} as const satisfies Record<string, [number, number, number, number]>

/** Seconds, for Framer Motion. Mirrors the CSS --duration-* tokens. */
export const duration = {
  instant: 0.1,
  fast: 0.15,
  base: 0.2,
  moderate: 0.22,
  overlay: 0.26,
  drawer: 0.32,
  loader: 1.6,
} as const

export const transition = {
  micro: { duration: duration.base, ease: ease.outQuint },
  overlay: { duration: duration.overlay, ease: ease.outExpo },
  drawer: { duration: duration.drawer, ease: ease.outExpo },
  exit: { duration: duration.fast, ease: ease.outQuint },
} satisfies Record<string, Transition>

/** Small, origin-aware pop used by floating surfaces. */
export const popVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transition.overlay },
  exit: { opacity: 0, scale: 0.98, transition: transition.exit },
}

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: transition.micro },
  exit: { opacity: 0, y: -4, transition: transition.exit },
}

/* -------------------------------------------------------------------------- */
/* Reduced motion: OS preference OR an explicit simulation (showcase toggle)   */
/* -------------------------------------------------------------------------- */

type MotionPreference = {
  /** true when the OS asks for less motion or the simulation is on */
  reduced: boolean
  /** true only when the OS asks for less motion */
  system: boolean
  simulated: boolean
  setSimulated: (v: boolean) => void
}

const MotionPreferenceContext = React.createContext<MotionPreference | null>(null)

export function MotionPreferenceProvider({ children }: { children: React.ReactNode }) {
  const system = useReducedMotion() ?? false
  const [simulated, setSimulated] = React.useState(false)
  const reduced = system || simulated

  React.useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", simulated)
  }, [simulated])

  const value = React.useMemo(
    () => ({ reduced, system, simulated, setSimulated }),
    [reduced, system, simulated]
  )

  return (
    <MotionPreferenceContext.Provider value={value}>
      {/* "user" honours the OS; "always" forces the simulation through Framer Motion */}
      <MotionConfig reducedMotion={simulated ? "always" : "user"}>{children}</MotionConfig>
    </MotionPreferenceContext.Provider>
  )
}

/** Use everywhere instead of framer's hook so the simulation toggle works. */
export function usePrefersReducedMotion(): boolean {
  const ctx = React.useContext(MotionPreferenceContext)
  const system = useReducedMotion() ?? false
  return ctx ? ctx.reduced : system
}

export function useMotionPreference(): MotionPreference {
  const ctx = React.useContext(MotionPreferenceContext)
  if (!ctx) throw new Error("useMotionPreference must be used inside <MotionPreferenceProvider>")
  return ctx
}
