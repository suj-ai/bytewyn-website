import * as React from "react"

import { cn } from "@/lib/utils"
import { fieldBase } from "@/lib/ui-classes"

export function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldBase,
        "h-11 px-3.5 py-2 text-[15px] md:text-sm",
        "file:mr-3 file:inline-flex file:h-7 file:rounded-md file:border-0 file:bg-secondary file:px-2.5 file:text-xs file:font-semibold file:text-secondary-foreground",
        type === "number" && "tabular-nums",
        className
      )}
      {...props}
    />
  )
}
