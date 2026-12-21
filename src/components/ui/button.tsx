import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button — brand: 44px touch target, 12px radius, Inter 600 14px.
 * Press feedback is a 0.98 scale (transform only, 150ms ease-out-quint).
 * Icons get 2px less horizontal padding on their side for optical balance.
 */
export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap",
    "rounded-lg font-sans text-sm font-semibold leading-none tracking-[-0.005em]",
    "transition-[background-color,border-color,color,box-shadow,transform] duration-fast ease-out-quint",
    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
    "aria-disabled:pointer-events-none",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary-hover active:bg-primary-active",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-cobalt-100 dark:hover:bg-accent",
        outline:
          "border border-border-strong bg-card text-foreground shadow-xs hover:border-primary hover:bg-secondary dark:border-border-strong dark:hover:border-ring",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
        destructive:
          "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive",
        link: "h-auto px-0 text-link underline-offset-4 hover:underline active:scale-100",
        "brand-gradient": [
          "isolate overflow-hidden text-white",
          // Tonal cobalt only (brand: no multi-hue gradients). Lit from above.
          "bg-[linear-gradient(180deg,var(--cobalt-400)_0%,var(--cobalt-500)_48%,var(--cobalt-600)_100%)]",
          "shadow-[inset_0_1px_0_0_rgb(255_255_255/0.22),inset_0_-1px_0_0_rgb(11_19_43/0.25),0_1px_2px_0_rgb(10_88_245/0.35)]",
          // Sheen: a translated pseudo-element, GPU only.
          "before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:-z-10 before:w-1/2",
          "before:bg-[linear-gradient(100deg,transparent,rgb(255_255_255/0.22),transparent)] before:-translate-x-full",
          "before:transition-transform before:duration-[600ms] before:ease-out-expo hover:before:translate-x-[400%]",
          "hover:brightness-[1.04]",
        ],
      },
      size: {
        sm: "h-9 px-3 text-[13px] has-[>svg]:px-2.5",
        default: "h-11 px-4 has-[>svg:first-child]:pl-3.5 has-[>svg:last-child]:pr-3.5",
        lg: "h-12 px-6 text-[15px] has-[>svg:first-child]:pl-5 has-[>svg:last-child]:pr-5",
        icon: "size-11",
        "icon-sm": "size-9 rounded-md",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "default"}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}
