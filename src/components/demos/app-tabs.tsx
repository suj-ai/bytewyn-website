"use client";

import { Check, Monitor, Smartphone } from "lucide-react";
import { TabsContent } from "@/components/ui/tabs";
import { apps } from "@/content/codebox";
import { cn } from "@/lib/utils";
import { PillTabs, tabPanel } from "./pill-tabs";

export function AppTabs() {
  return (
    <PillTabs
      label="CodeBox applications"
      items={apps.map(({ id, name }) => ({ value: id, label: name }))}
      defaultValue="creator"
      className="gap-8"
      listClassName="h-13 bg-card [&_button]:px-5"
    >
      {apps.map((app) => (
        <TabsContent
          key={app.id}
          value={app.id}
          forceMount
          className={cn("grid gap-8 lg:grid-cols-[1fr_1.1fr]", tabPanel)}
        >
          <div>
            <h3>{app.name}</h3>
            <p className="mt-2 text-lg text-mist">{app.who}</p>
            <ul className="mt-6 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
              {app.capabilities.map((capability) => (
                <li key={capability} className="flex gap-2.5">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky" />
                  {capability}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                { Icon: Smartphone, label: "Mobile and web", text: app.web },
                { Icon: Monitor, label: "Desktop", text: app.desktop },
              ].map(({ Icon, label, text }) => (
                <div key={label} className="rounded-xl border bg-card p-4">
                  <p className="label-mono flex items-center gap-2 text-sky">
                    <Icon aria-hidden="true" className="size-4" />
                    {label}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.6] text-mist">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <AppMock menu={app.menu}>{app.id === "creator" ? <CreatorScreen /> : <LearnerScreen />}</AppMock>
        </TabsContent>
      ))}
    </PillTabs>
  );
}

/** Decorative: the lists beside it say the same thing in text. */
function AppMock({ menu, children }: { menu: string[]; children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className="h-fit overflow-hidden rounded-2xl border bg-card shadow-xl">
      <div className="grid grid-cols-[110px_1fr] sm:grid-cols-[150px_1fr]">
        <div className="space-y-1 border-r p-3 text-xs">
          {menu.map((item, i) => (
            <div key={item} className={`rounded-sm px-2.5 py-2 ${i === 0 ? "bg-cobalt-500 text-white" : "text-muted-foreground"}`}>
              {item}
            </div>
          ))}
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

function CreatorScreen() {
  return (
    <>
      <p className="label-mono text-sky">AI Foundations · Batch A</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Enrolled", "Completion", "Avg. score"].map((label) => (
          <div key={label} className="rounded-md border p-2.5">
            <p className="truncate text-[10px] text-muted-foreground">{label}</p>
            <div className="mt-2 h-4 w-3/5 rounded-xs bg-skeleton" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex h-36 items-end gap-1.5 rounded-md border p-2.5">
        {[40, 62, 55, 78, 70, 88, 64, 92].map((height, i) => (
          <span
            key={i}
            className="reveal-grow flex-1 rounded-xs bg-cobalt-500"
            style={{ height: `${height}%`, "--i": i } as React.CSSProperties}
          />
        ))}
      </div>
    </>
  );
}

function LearnerScreen() {
  return (
    <>
      <p className="label-mono text-sky">Continue · Lesson 2.3</p>
      <div className="mt-3 flex aspect-[16/8] items-center justify-center rounded-md border bg-background text-xs text-muted-foreground">
        Softmax and temperature
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-md border border-cobalt-500 p-2.5">Interactive component ready</div>
        <div className="rounded-md border p-2.5 text-muted-foreground">Quiz</div>
      </div>
    </>
  );
}
