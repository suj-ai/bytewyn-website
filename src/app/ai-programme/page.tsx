import { Check, Monitor } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Section, SectionHead } from "@/components/section";
import { LevelLadder } from "@/components/sections/level-ladder";
import { ProgrammeBuilder } from "@/components/sections/programme-builder";
import { campusFit, managed, programmeFaq } from "@/content/programme";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { courseListSchema } from "@/lib/schema";

export const metadata = pageMetadata("programme");

export default function ProgrammePage() {
  return (
    <>
      <JsonLd data={courseListSchema} />
      <PageHeader
        tone="navy"
        crumbs={[pages.programme]}
        pattern="path"
        title="A three-level AI programme for colleges in Chennai and Tamil Nadu"
        lede="ByteWyn Academy teaches and manages the whole programme, from first principles to running language models locally. It fits beside your existing curriculum and timetable."
      >
        <ButtonLink href={pages.contact.path} variant="white" className="mt-9">
          Plan it for your college
        </ButtonLink>
      </PageHeader>

      <Section>
        <SectionHead
          eyebrow="The three levels"
          title="Choose a level, a combination or all three"
          lede="Colleges can select individual levels, combinations, specific modules or the complete programme, based on what their students need."
        />
        <div className="mt-16">
          <LevelLadder />
        </div>
        <Reveal className="mt-10">
          <ProgrammeBuilder />
        </Reveal>
      </Section>

      <Section tone="tint" className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHead
          eyebrow="What ByteWyn manages"
          title={"We run it.\nYou see the progress."}
          lede={
            <>
              During the initial launch, ByteWyn Academy takes responsibility for the full learning
              operation, delivered on{" "}
              <Link href={pages.codebox.path} className="text-link-inline">
                the CodeBox learning platform
              </Link>
              .
            </>
          }
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {managed.map((item, index) => (
            <Reveal
              as="li"
              key={item}
              delay={index * 50}
              className="flex items-center gap-3 rounded-lg border bg-card px-4 py-4 text-[15px]"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-sm bg-cobalt-500">
                <Check aria-hidden="true" className="size-4 text-white" />
              </span>
              {item}
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead eyebrow="Fits your campus" title="Introduce it without rearranging anything" className="mb-12" />
        <div className="grid gap-4 md:grid-cols-3">
          {campusFit.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="rounded-2xl border bg-card p-6">
              <span className="grid size-10 place-items-center rounded-md bg-navy">
                <Check aria-hidden="true" className="size-5 text-sky" />
              </span>
              <h3 className="mt-6">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-muted-foreground">{item.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-4 flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/5 p-5 text-[15px]">
          <Monitor aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-warning" />
          <p>
            Practical desktop exercises, such as the Coding Sandbox and local models, depend on device
            compatibility and installation requirements. We check these with you during onboarding.
          </p>
        </Reveal>
      </Section>

      <Faq title="Questions colleges ask" items={programmeFaq} />
    </>
  );
}
