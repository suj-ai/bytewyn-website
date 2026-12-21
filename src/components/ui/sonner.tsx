"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheck, CircleExclamationPoint, Info, TriangleExclamationPoint } from "lucide-react"

import { useTheme } from "@/hooks/use-theme"
import { Spinner } from "@/components/loaders/spinner"

/**
 * Toaster — Sonner bound to brand tokens. Sonner already animates with
 * transforms and supports swipe-to-dismiss; only the surface is restyled.
 */
export function Toaster(props: ToasterProps) {
  const { theme } = useTheme()
  return (
    <Sonner
      theme={theme}
      position="bottom-right"
      gap={10}
      offset={20}
      icons={{
        success: <CircleCheck className="size-[18px] text-success" />,
        error: <CircleExclamationPoint className="size-[18px] text-destructive" />,
        warning: <TriangleExclamationPoint className="size-[18px] text-warning" />,
        info: <Info className="size-[18px] text-info" />,
        loading: <Spinner size={16} />,
      }}
      toastOptions={{
        classNames: {
          toast:
            "group/toast !items-start !gap-3 !rounded-xl !border !border-border !bg-popover !p-4 !text-popover-foreground !shadow-lg !font-sans",
          title: "!text-sm !font-semibold !leading-snug",
          description: "!text-[13px] !leading-snug !text-muted-foreground",
          icon: "!mt-px",
          actionButton:
            "!h-8 !rounded-md !bg-primary !px-3 !text-xs !font-semibold !text-primary-foreground transition-transform active:scale-[0.97]",
          cancelButton: "!h-8 !rounded-md !bg-muted !px-3 !text-xs !font-semibold !text-foreground",
          closeButton: "!border-border !bg-popover !text-muted-foreground hover:!text-foreground",
        },
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { toast } from "sonner"
