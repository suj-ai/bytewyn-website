/**
 * Shared class fragments so every floating surface, focus ring and field
 * behaves identically. Kept as plain strings so tailwind can see them.
 */

/** 2px cobalt ring offset from the surface — visible on every background. */
export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

/** Field chrome: hairline input border (≥3:1), card surface, cobalt focus. */
export const fieldBase =
  "flex w-full min-w-0 rounded-lg border border-input bg-card text-foreground shadow-xs transition-[color,box-shadow,border-color] duration-fast ease-out-quint " +
  "placeholder:text-muted-foreground/80 selection:bg-brand-sky/50 " +
  "hover:border-border-strong dark:hover:border-input " +
  "focus-visible:outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/25 " +
  "aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 " +
  "disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"

/**
 * Floating surfaces (popover, dropdown, select, hover card, tooltip).
 * Scale from the trigger's transform-origin (Radix exposes it per component),
 * enter 200ms ease-out-expo, exit 100ms — exits are always faster.
 */
export const floatingMotion =
  "data-[state=open]:animate-in data-[state=closed]:animate-out " +
  "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 " +
  "data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-[0.98] " +
  "data-[side=bottom]:slide-in-from-top-1 data-[side=top]:slide-in-from-bottom-1 " +
  "data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 " +
  "data-[state=open]:duration-base data-[state=closed]:duration-instant ease-out-expo"

export const floatingSurface =
  "z-50 rounded-xl border border-border bg-popover text-popover-foreground shadow-lg"

/** Menu-like rows (dropdown, select, command). 36px rows, 8px radius. */
export const menuItem =
  "relative flex min-h-9 cursor-default select-none items-center gap-2 rounded-md px-2.5 py-1.5 text-sm outline-none " +
  "transition-colors duration-instant " +
  "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground " +
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-50 " +
  "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-muted-foreground"
