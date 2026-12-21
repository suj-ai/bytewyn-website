import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { partnerships } from "@/content/institutions";

/** Large disclosure rows for a navy section. */
export function Partnerships() {
  return (
    <Reveal className="divide-y border-y">
      {partnerships.map((model, index) => (
        <details key={model.title} className="disclosure group/row" open={index === 0}>
          <summary className="grid grid-cols-[28px_1fr_32px] items-center gap-4 py-6 sm:grid-cols-[64px_1fr_40px]">
            <span aria-hidden="true" className="font-mono text-xs text-sky">
              0{index + 1}
            </span>
            <h3 className="text-2xl text-muted-foreground transition-colors duration-base group-open/row:text-white group-hover/row:text-white sm:text-4xl">
              {model.title}
            </h3>
            <span className="grid size-8 place-items-center justify-self-end rounded-sm border transition-colors duration-base group-open/row:border-cobalt-500 group-open/row:bg-cobalt-500">
              <Plus
                aria-hidden="true"
                className="size-4 text-white transition-transform duration-base ease-out-quint group-open/row:rotate-45"
              />
            </span>
          </summary>
          <p className="max-w-[72ch] pb-7 pl-11 text-[15px] leading-[1.7] text-mist sm:pl-20">{model.text}</p>
        </details>
      ))}
    </Reveal>
  );
}
