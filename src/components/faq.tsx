import { Plus } from "lucide-react";
import { Reveal } from "./reveal";
import { Section, SectionHead } from "./section";

/** Closed answers are still in the HTML, and every item opens without JavaScript. */
export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <Section tone="white" className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
      <SectionHead eyebrow="Questions" title={title} />
      <Reveal className="divide-y border-y">
        {items.map((item, index) => (
          <details key={item.q} className="disclosure group" open={index === 0}>
            <summary className="flex items-center justify-between gap-4 rounded-md py-5 transition-colors duration-fast hover:text-link">
              <h3 className="text-lg">{item.q}</h3>
              <span className="grid size-7 shrink-0 place-items-center rounded-md border bg-card">
                <Plus
                  aria-hidden="true"
                  className="size-4 text-muted-foreground transition-transform duration-base ease-out-quint group-open:rotate-45"
                />
              </span>
            </summary>
            <p className="max-w-2xl pr-11 pb-6 text-[15px] leading-[1.7] text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </Reveal>
    </Section>
  );
}
