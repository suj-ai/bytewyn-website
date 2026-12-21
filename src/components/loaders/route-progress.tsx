"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * <RouteProgress> — 2px brand-cobalt hairline pinned to the viewport top.
 * While `active`, it trickles asymptotically toward 92% (each tick closes a
 * fraction of the remaining gap, so it slows but never stalls). On finish it
 * snaps to 100%, then fades. Width never animates: scaleX on a full-width bar.
 */
export function RouteProgress({
  active,
  className,
  label = "Loading page",
}: {
  active: boolean
  className?: string
  label?: string
}) {
  const [value, setValue] = React.useState(0)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    if (active) {
      setVisible(true)
      setValue(0.08)
      const id = window.setInterval(() => {
        setValue((v) => {
          const remaining = 0.92 - v
          // Faster early, then slower: proportional step with a small floor.
          return v + Math.max(remaining * 0.1, 0.002)
        })
      }, 200)
      return () => window.clearInterval(id)
    }
    if (!visible) return
    setValue(1)
    const t = window.setTimeout(() => {
      setVisible(false)
      window.setTimeout(() => setValue(0), 320)
    }, 260)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      aria-hidden={!visible}
      data-slot="route-progress"
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 transition-opacity duration-drawer ease-out-quint",
        visible ? "opacity-100" : "opacity-0",
        className
      )}
    >
      <div
        className={cn("h-full origin-left bg-primary dark:bg-link", visible ? "transition-transform duration-base ease-out-expo" : "transition-none")}
        style={{ transform: `scaleX(${Math.min(value, 1)})` }}
      >
        {/* Leading-edge glow: the "byte" at the head of the bar. */}
        <span className="absolute right-0 top-0 h-full w-24 bg-gradient-to-r from-transparent to-brand-sky opacity-80" />
      </div>
    </div>
  )
}

/** Imperative helper: `const nav = useRouteProgress(); nav.start(); nav.done()`. */
export function useRouteProgress() {
  const [active, setActive] = React.useState(false)
  const start = React.useCallback(() => setActive(true), [])
  const done = React.useCallback(() => setActive(false), [])
  return { active, start, done }
}
