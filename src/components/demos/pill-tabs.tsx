"use client";

import { MotionConfig } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/**
 * Design system tabs with the brand-coloured indicator. Give each `TabsContent` `forceMount` and
 * `tabPanel`, so panels that are not showing stay in the HTML.
 */
export function PillTabs({
  label,
  items,
  tone = "cobalt",
  listClassName,
  children,
  ...props
}: {
  label: string;
  items: { value: string; label: string; lang?: string }[];
  tone?: "cobalt" | "navy";
  listClassName?: string;
  children?: React.ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <Tabs {...props}>
        <TabsList
          aria-label={label}
          className={cn(
            "[&_[aria-hidden]]:border-transparent",
            tone === "cobalt" ? "[&_[aria-hidden]]:bg-cobalt-500" : "[&_[aria-hidden]]:bg-navy",
            listClassName,
          )}
        >
          {items.map((item) => (
            <TabsTrigger
              key={item.value}
              value={item.value}
              lang={item.lang}
              className="data-[state=active]:text-white"
            >
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {children}
      </Tabs>
    </MotionConfig>
  );
}

export const tabPanel = "data-[state=inactive]:hidden";
