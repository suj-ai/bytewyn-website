import {
  BarChart3,
  Bot,
  Languages,
  LifeBuoy,
  ListChecks,
  type LucideIcon,
  PenTool,
  PlayCircle,
  Radio,
  SlidersHorizontal,
  Store,
  TerminalSquare,
  TextCursorInput,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Ruler } from "@/components/ruler";
import { type FeatureId, featureGroups } from "@/content/codebox";
import { cn } from "@/lib/utils";
import { FeatureArt } from "./feature-art";

const wide = "sm:col-span-2";
const layout: { id: FeatureId; Icon: LucideIcon; span?: string }[] = [
  { id: "board", Icon: PenTool, span: `${wide} lg:row-span-2` },
  { id: "interactive", Icon: SlidersHorizontal, span: wide },
  { id: "bot", Icon: Bot },
  { id: "sandbox", Icon: TerminalSquare },
  { id: "videos", Icon: PlayCircle },
  { id: "live", Icon: Radio },
  { id: "assist", Icon: LifeBuoy },
  { id: "quiz", Icon: ListChecks },
  { id: "inline", Icon: TextCursorInput, span: wide },
  { id: "community", Icon: Users },
  { id: "languages", Icon: Languages },
  { id: "monetise", Icon: Store, span: wide },
  { id: "analytics", Icon: BarChart3, span: wide },
];

const features = featureGroups.flatMap((group) =>
  group.features.map((feature, index) => ({
    ...feature,
    group: group.title,
    position: index + 1,
    groupSize: group.features.length,
  })),
);
export const featureCount = features.length;

export function FeatureBento() {
  return (
    <ul className="grid auto-rows-[minmax(190px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {layout.map(({ id, Icon, span }, index) => {
        const feature = features.find((item) => item.id === id)!;
        return (
          <Reveal as="li" key={id} delay={(index % 4) * 60} className={cn("min-w-0", span)}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border bg-card p-6 transition-[border-color,box-shadow,translate,scale] duration-300 ease-out-quint hover:-translate-y-1 hover:scale-[1.015] hover:border-cobalt-300 hover:shadow-xl">
              <div className="flex items-start justify-between">
                <span className="relative grid size-11 place-items-center">
                  <span className="absolute inset-0 translate-1 rounded-[11px] bg-sky transition-transform duration-300 ease-out-quint group-hover:translate-1.5" />
                  <span className="absolute inset-0 rounded-[11px] bg-cobalt-500" />
                  <Icon aria-hidden="true" className="relative size-5 text-white" />
                </span>
                <span className="label-mono text-muted-foreground">{feature.group}</span>
              </div>
              <FeatureArt id={id} className={id === "board" ? "my-6" : "my-5"} />
              <div className="mt-4">
                <h3 className={id === "board" ? "text-2xl" : "text-lg"}>{feature.name}</h3>
                <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">{feature.text}</p>
                <Ruler
                  value={feature.position}
                  units={feature.groupSize}
                  reading={`${feature.position} of ${feature.groupSize} · ${feature.group}`}
                  className="mt-5"
                />
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
