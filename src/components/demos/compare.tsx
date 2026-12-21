"use client";

import { Bot, Eye, Pause, Search, SlidersHorizontal, TerminalSquare, Video } from "lucide-react";
import { TabsContent } from "@/components/ui/tabs";
import { comparison } from "@/content/codebox";
import { cn } from "@/lib/utils";
import { PillTabs, tabPanel } from "./pill-tabs";

const MODES = [
  { value: "video", label: "Video-first platform", icons: [Eye, Pause, TerminalSquare, Search] },
  { value: "codebox", label: "CodeBox", icons: [Video, SlidersHorizontal, TerminalSquare, Bot] },
];

export function Compare() {
  return (
    <div className="rounded-2xl border bg-card p-5 sm:p-8">
      <PillTabs label="Compare platforms" items={MODES} tone="navy" defaultValue="codebox" className="gap-7">
        {MODES.map(({ value, icons }, column) => (
          <TabsContent key={value} value={value} forceMount className={tabPanel}>
            <ol className="space-y-3">
              {comparison.map(([moment, ...answers], i) => {
                const Icon = icons[i];
                return (
                  <li
                    key={moment}
                    className={cn(
                      "flex items-center gap-4 rounded-lg border px-4 py-3.5",
                      value === "codebox" ? "border-cobalt-200 bg-secondary" : "bg-background",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className={cn("size-5 shrink-0", value === "codebox" ? "text-cobalt-500" : "text-input")}
                    />
                    <div>
                      <p className="text-[13px] text-muted-foreground">{moment}</p>
                      <p className="text-[15px] font-medium">{answers[column]}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </TabsContent>
        ))}
      </PillTabs>
    </div>
  );
}
