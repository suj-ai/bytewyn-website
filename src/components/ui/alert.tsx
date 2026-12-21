import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleCheck, CircleExclamationPoint, Info, TriangleExclamationPoint } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Alert — tinted 8% surface + 25% hairline in the status hue. The tint keeps
 * body text on the normal foreground for maximum legibility; only the icon
 * and title carry the status colour (≥ 4.5:1 on both themes).
 */
const alertVariants = cva(
  [
    "relative grid w-full grid-cols-[0_1fr] items-start gap-y-1 rounded-xl border px-4 py-3.5 text-sm",
    "has-[>svg]:grid-cols-[20px_1fr] has-[>svg]:gap-x-3 [&>svg]:mt-px [&>svg]:size-5",
  ],
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground [&>svg]:text-foreground",
        info: "border-info/25 bg-info/[0.07] [&>svg]:text-info [&_[data-slot=alert-title]]:text-info",
        success: "border-success/25 bg-success/[0.07] [&>svg]:text-success [&_[data-slot=alert-title]]:text-success",
        warning: "border-warning/30 bg-warning/[0.08] [&>svg]:text-warning [&_[data-slot=alert-title]]:text-warning",
        destructive:
          "border-destructive/25 bg-destructive/[0.07] [&>svg]:text-destructive [&_[data-slot=alert-title]]:text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

const icons = {
  default: Info,
  info: Info,
  success: CircleCheck,
  warning: TriangleExclamationPoint,
  destructive: CircleExclamationPoint,
} as const

export function Alert({
  className,
  variant = "default",
  icon = true,
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants> & { icon?: boolean }) {
  const Icon = icons[variant ?? "default"]
  return (
    <div
      data-slot="alert"
      role={variant === "destructive" || variant === "warning" ? "alert" : "status"}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {icon && <Icon aria-hidden="true" />}
      {children}
    </div>
  )
}

export function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-title" className={cn("col-start-2 font-semibold leading-snug", className)} {...props} />
}

export function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("col-start-2 grid justify-items-start gap-1 text-[13px] leading-relaxed text-muted-foreground [&_p]:leading-relaxed", className)}
      {...props}
    />
  )
}
