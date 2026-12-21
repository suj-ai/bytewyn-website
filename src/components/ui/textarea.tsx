import * as React from "react"

import { cn } from "@/lib/utils"
import { fieldBase } from "@/lib/ui-classes"

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldBase,
        "field-sizing-content min-h-24 px-3.5 py-2.5 text-[15px] leading-relaxed md:text-sm",
        className
      )}
      {...props}
    />
  )
}
