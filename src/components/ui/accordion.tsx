"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Accordion — no height animation (layout). The panel's height changes in one
 * frame and its content is revealed with a clip-path wipe + fade instead.
 */
export const Accordion = (props: React.ComponentProps<typeof AccordionPrimitive.Root>) => (
  <AccordionPrimitive.Root data-slot="accordion" {...props} />
)

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item data-slot="accordion-item" className={cn("border-b border-border last:border-b-0", className)} {...props} />
}

export function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/acc flex min-h-12 flex-1 items-center justify-between gap-4 rounded-md py-3 text-left font-display text-[15px] font-semibold",
          "transition-colors duration-fast hover:text-link",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:pointer-events-none disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}
        <span className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-card transition-colors duration-fast group-hover/acc:border-primary">
          <ChevronDown
            className="size-4 text-muted-foreground transition-transform duration-base ease-out-quint group-data-[state=open]/acc:rotate-180"
            aria-hidden="true"
          />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

export function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className={cn(
        "overflow-hidden text-sm text-muted-foreground",
        "data-[state=open]:animate-[bw-acc-in_var(--duration-moderate)_var(--ease-out-quint)_both]",
        "data-[state=closed]:animate-[bw-acc-out_var(--duration-instant)_var(--ease-out-quint)_both]"
      )}
      {...props}
    >
      <div className={cn("pb-4 pr-11", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}
