"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/** Thumb travels with transform only; the track colour cross-fades. */
export function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer group/switch inline-flex h-6 w-10 shrink-0 items-center rounded-full border border-transparent p-0.5",
        "transition-colors duration-base ease-out-quint",
        "data-[state=unchecked]:bg-input/60 data-[state=checked]:bg-primary dark:data-[state=unchecked]:bg-input",
        "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-5 rounded-full bg-white shadow-[0_1px_2px_rgb(11_19_43/0.25),0_0_0_0.5px_rgb(11_19_43/0.06)]",
          "transition-transform duration-moderate ease-out-quint",
          "data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0",
          // A slight squash on press reads as physical.
          "group-active/switch:scale-x-110 group-active/switch:data-[state=checked]:origin-right group-active/switch:data-[state=unchecked]:origin-left"
        )}
      />
    </SwitchPrimitive.Root>
  )
}
