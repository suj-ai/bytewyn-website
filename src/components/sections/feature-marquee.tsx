import { Byte } from "@/components/brand/byte";
import { featureGroups } from "@/content/codebox";

const names = featureGroups.flatMap((group) => group.features.map((feature) => feature.name));

/** Decorative: the same features are listed in full further down the page. Pauses on hover. */
export function FeatureMarquee() {
  return (
    <div aria-hidden="true" className="group overflow-hidden border-y bg-card py-8">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[...names, ...names].map((name, index) => (
          <span
            key={index}
            className="flex items-center gap-8 pr-8 font-display text-4xl font-extrabold tracking-[-0.03em] whitespace-nowrap sm:text-6xl"
          >
            <span className={index % names.length % 2 ? "text-outline" : ""}>{name}</span>
            <Byte className="size-4.5" />
          </span>
        ))}
      </div>
    </div>
  );
}
