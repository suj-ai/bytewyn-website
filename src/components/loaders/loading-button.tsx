"use client"

import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "@/components/ui/button"
import { Spinner } from "@/components/loaders/spinner"

/* -------------------------------------------------------------------------- */
/* Deterministic action state machine                                         */
/*   idle ──START──▶ loading ──RESOLVE──▶ success ──RESET──▶ idle             */
/*                           └─REJECT──▶ error   ──RESET──▶ idle              */
/* Invalid events are ignored, so double-clicks can never re-enter loading.   */
/* -------------------------------------------------------------------------- */

export type ActionState = "idle" | "loading" | "success" | "error"
type ActionEvent = { type: "START" } | { type: "RESOLVE" } | { type: "REJECT" } | { type: "RESET" }

export function actionReducer(state: ActionState, event: ActionEvent): ActionState {
  switch (state) {
    case "idle":
      return event.type === "START" ? "loading" : state
    case "loading":
      if (event.type === "RESOLVE") return "success"
      if (event.type === "REJECT") return "error"
      return state
    case "success":
    case "error":
      if (event.type === "RESET") return "idle"
      if (event.type === "START") return "loading"
      return state
  }
}

export function useActionStateMachine({ resetAfter = 1800 }: { resetAfter?: number } = {}) {
  const [state, dispatch] = React.useReducer(actionReducer, "idle")
  const runId = React.useRef(0)

  React.useEffect(() => {
    if (state !== "success" && state !== "error") return
    if (resetAfter <= 0) return
    const t = window.setTimeout(() => dispatch({ type: "RESET" }), resetAfter)
    return () => window.clearTimeout(t)
  }, [state, resetAfter])

  const run = React.useCallback(
    async <T,>(task: () => Promise<T> | T): Promise<T | undefined> => {
      if (state === "loading") return undefined
      const id = ++runId.current
      dispatch({ type: "START" })
      try {
        const result = await task()
        if (id === runId.current) dispatch({ type: "RESOLVE" })
        return result
      } catch (err) {
        if (id === runId.current) dispatch({ type: "REJECT" })
        console.error(err)
        return undefined
      }
    },
    [state]
  )

  const reset = React.useCallback(() => {
    runId.current++
    dispatch({ type: "RESET" })
  }, [])

  return { state, run, reset, dispatch }
}

/* -------------------------------------------------------------------------- */
/* Animated status glyphs                                                     */
/* -------------------------------------------------------------------------- */

/** Checkmark revealed with a clip-path wipe (no stroke-dash paint work). */
export function AnimatedCheck({ active, className }: { active: boolean; className?: string }) {
  return (
    <span className={cn("grid size-4 place-items-center", className)} aria-hidden="true">
      {active && (
        <svg viewBox="0 0 16 16" className="size-4 animate-bw-check-reveal" fill="none">
          <path d="M3 8.5 6.4 11.8 13 4.8" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  )
}

/** A crossfading layer in the grid stack. Inactive layers still take space. */
function Layer({ active, children, className }: { active: boolean; children: React.ReactNode; className?: string }) {
  return (
    <span
      aria-hidden={!active}
      data-active={active}
      className={cn(
        "inline-flex items-center justify-center gap-2 [grid-area:1/1]",
        "transition-[opacity,transform] duration-moderate ease-out-quint",
        "data-[active=false]:pointer-events-none data-[active=false]:scale-[0.88] data-[active=false]:opacity-0",
        className
      )}
    >
      {children}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* <LoadingButton>                                                            */
/* -------------------------------------------------------------------------- */

export type LoadingButtonProps = Omit<ButtonProps, "onClick"> & {
  /** Controlled state. Omit and pass `onAction` to let the button run itself. */
  state?: ActionState
  /** Async work; the button walks idle → loading → success | error → idle. */
  onAction?: (e: React.MouseEvent<HTMLButtonElement>) => Promise<unknown> | unknown
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  onStateChange?: (state: ActionState) => void
  loadingLabel?: React.ReactNode
  successLabel?: React.ReactNode
  errorLabel?: React.ReactNode
  /** Screen-reader announcements (default: derived from labels). */
  announcements?: Partial<Record<ActionState, string>>
  /** 0–100: renders the progress-fill sweep behind the label. */
  progress?: number | null
  /** ms before success/error return to idle (uncontrolled only). */
  resetAfter?: number
  /** Icon-only mode: the trigger icon is optically swapped for a micro-spinner. */
  iconOnly?: boolean
}

export const LoadingButton = React.forwardRef<HTMLButtonElement, LoadingButtonProps>(function LoadingButton(
  {
    state: stateProp,
    onAction,
    onClick,
    onStateChange,
    loadingLabel,
    successLabel,
    errorLabel,
    announcements,
    progress = null,
    resetAfter = 1800,
    iconOnly = false,
    children,
    className,
    size,
    variant,
    ...props
  },
  ref
) {
  const machine = useActionStateMachine({ resetAfter })
  const state = stateProp ?? machine.state
  const busy = state === "loading"

  const prev = React.useRef(state)
  React.useEffect(() => {
    if (prev.current !== state) onStateChange?.(state)
    prev.current = state
  }, [state, onStateChange])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (busy) {
      e.preventDefault()
      return
    }
    onClick?.(e)
    if (onAction && stateProp === undefined) void machine.run(() => onAction(e))
    else if (onAction) void onAction(e)
  }

  const textOf = (n: React.ReactNode) => (typeof n === "string" ? n : undefined)
  const announce: Record<ActionState, string> = {
    idle: "",
    loading: announcements?.loading ?? textOf(loadingLabel) ?? "Working…",
    success: announcements?.success ?? textOf(successLabel) ?? "Done",
    error: announcements?.error ?? textOf(errorLabel) ?? "Something went wrong",
  }

  const spinnerSize = iconOnly || size === "sm" || size === "icon-sm" ? 14 : 16
  const showProgress = typeof progress === "number"
  const pct = Math.max(0, Math.min(100, progress ?? 0))

  return (
    <Button
      ref={ref}
      size={iconOnly && !size ? "icon" : size}
      variant={variant}
      data-state={state}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      onClick={handleClick}
      className={cn(
        "isolate overflow-hidden",
        // Pointer lock without opacity wash-out: the button keeps full colour.
        busy && "pointer-events-none cursor-progress",
        state === "error" && "animate-bw-shake",
        state === "success" && variant !== "outline" && variant !== "ghost" && "bg-success text-success-foreground hover:bg-success",
        state === "error" && variant !== "outline" && variant !== "ghost" && "bg-destructive text-destructive-foreground hover:bg-destructive",
        className
      )}
      {...props}
    >
      {showProgress && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 origin-left bg-white/20 transition-transform duration-drawer ease-out-expo dark:bg-white/15"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      )}

      <span className="grid place-items-center">
        <Layer active={state === "idle"}>{children}</Layer>
        <Layer active={state === "loading"}>
          <Spinner size={spinnerSize} label="" aria-hidden="true" role="presentation" />
          {!iconOnly && (loadingLabel ?? children)}
          {showProgress && !iconOnly && (
            <span className="tabular-nums" aria-hidden="true">
              {Math.round(pct)}%
            </span>
          )}
        </Layer>
        <Layer active={state === "success"}>
          <AnimatedCheck active={state === "success"} />
          {!iconOnly && (successLabel ?? children)}
        </Layer>
        <Layer active={state === "error"}>
          <X className="size-4" aria-hidden="true" />
          {!iconOnly && (errorLabel ?? children)}
        </Layer>
      </span>

      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announce[state]}
      </span>
    </Button>
  )
})

/** Icon-only convenience wrapper; `aria-label` is required. */
export function IconLoadingButton({
  "aria-label": ariaLabel,
  ...props
}: LoadingButtonProps & { "aria-label": string }) {
  return <LoadingButton iconOnly aria-label={ariaLabel} {...props} />
}
