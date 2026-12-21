"use client";

import { Tabs } from "radix-ui";
import { useState } from "react";
import { Byte } from "@/components/brand/byte";
import { audiences } from "@/content/institutions";

/** Every panel is in the HTML. Only the chosen one shows. */
export function Audiences() {
  const [active, setActive] = useState(audiences[0].title);

  return (
    <Tabs.Root
      value={active}
      onValueChange={setActive}
      orientation="vertical"
      className="grid gap-6 lg:grid-cols-[1fr_1.3fr]"
    >
      <Tabs.List aria-label="Who ByteWyn is for" className="flex flex-col">
        {audiences.map((audience, index) => (
          <Tabs.Trigger
            key={audience.title}
            value={audience.title}
            onMouseEnter={() => setActive(audience.title)}
            className="group flex items-center justify-between border-b py-5 text-left font-display text-xl font-bold tracking-[-0.02em] text-muted-foreground transition-colors duration-base hover:text-foreground data-[state=active]:text-foreground sm:text-2xl"
          >
            <span className="flex items-baseline gap-4">
              <span aria-hidden="true" className="font-mono text-[11px] text-cobalt-600">
                0{index + 1}
              </span>
              {audience.title}
            </span>
            <Byte className="mr-1 size-3.5 scale-0 -rotate-45 transition-[scale,rotate] duration-300 ease-out-expo group-data-[state=active]:scale-100 group-data-[state=active]:rotate-0" />
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {audiences.map((audience) => (
        <Tabs.Content
          key={audience.title}
          value={audience.title}
          forceMount
          className="relative overflow-hidden rounded-2xl bg-cobalt-500 p-7 text-white duration-500 ease-out-expo data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-right-4 data-[state=inactive]:hidden sm:p-10"
        >
          <span aria-hidden="true" className="absolute -top-10 -right-10 size-44 rounded-[44px] bg-white/10" />
          <h3 className="label-mono relative text-ice">{audience.title}</h3>
          <p className="relative mt-4 max-w-[30ch] font-display text-2xl leading-tight text-balance font-bold tracking-[-0.02em] sm:text-3xl">
            {audience.text}
          </p>
          <ul className="relative mt-8 flex flex-wrap gap-2 text-sm">
            {audience.who.map((group) => (
              <li key={group} className="rounded-md border border-white/30 px-3 py-2">
                {group}
              </li>
            ))}
          </ul>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
