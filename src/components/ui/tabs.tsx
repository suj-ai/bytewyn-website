"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { LayoutGroup, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { transition } from "@/lib/motion"

/**
 * Tabs with a shared-layout indicator. Framer's layout animation moves the
 * pill with transforms only, and it is interruptible mid-flight.
 */
const TabsValueContext = React.createContext<{ value?: string; variant: "pill" | "underline" }>({ variant: "pill" })

export function Tabs({
  className,
  value: valueProp,
  defaultValue,
  onValueChange,
  variant = "pill",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root> & { variant?: "pill" | "underline" }) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const value = valueProp ?? uncontrolled
  const id = React.useId()
  return (
    <TabsValueContext.Provider value={{ value, variant }}>
      <LayoutGroup id={id}>
        <TabsPrimitive.Root
          data-slot="tabs"
          value={value}
          onValueChange={(v) => {
            setUncontrolled(v)
            onValueChange?.(v)
          }}
          className={cn("flex flex-col gap-4", className)}
          {...props}
        />
      </LayoutGroup>
    </TabsValueContext.Provider>
  )
}

export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  const { variant } = React.useContext(TabsValueContext)
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(
        "inline-flex w-fit items-center text-muted-foreground",
        variant === "pill" && "h-11 gap-1 rounded-xl border border-border bg-muted p-1",
        variant === "underline" && "h-11 gap-4 border-b border-border",
        className
      )}
      {...props}
    />
  )
}

export function TabsTrigger({ className, children, value, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const ctx = React.useContext(TabsValueContext)
  const active = ctx.value === value
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      value={value}
      className={cn(
        "relative inline-flex h-full items-center justify-center gap-1.5 whitespace-nowrap text-sm font-semibold",
        "transition-colors duration-fast ease-out-quint hover:text-foreground data-[state=active]:text-foreground",
        "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
        ctx.variant === "pill" && "rounded-lg px-3.5",
        ctx.variant === "underline" && "px-0.5",
        className
      )}
      {...props}
    >
      {active && (
        <motion.span
          layoutId="tab-indicator"
          transition={transition.micro}
          aria-hidden="true"
          className={cn(
            "absolute",
            ctx.variant === "pill" && "inset-0 rounded-lg border border-border bg-card shadow-sm",
            ctx.variant === "underline" && "inset-x-0 -bottom-px h-0.5 rounded-full bg-primary"
          )}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
    </TabsPrimitive.Trigger>
  )
}

export function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "flex-1 outline-none data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-bottom-1 duration-base ease-out-quint",
        className
      )}
      {...props}
    />
  )
}
