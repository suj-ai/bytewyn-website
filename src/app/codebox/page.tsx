import { ButtonLink } from "@/components/button-link";
import { AppTabs } from "@/components/demos/app-tabs";
import { BoardSync } from "@/components/demos/board-sync";
import { BotDemo } from "@/components/demos/bot-demo";
import { Compare } from "@/components/demos/compare";
import { InlineAi } from "@/components/demos/inline-ai";
import { LangDemo } from "@/components/demos/lang-demo";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Section, SectionHead } from "@/components/section";
import { FeatureBento } from "@/components/sections/feature-bento";
import { codeboxFaq, courseModels } from "@/content/codebox";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { codeboxSchema } from "@/lib/schema";

export const metadata = pageMetadata("codebox");

export default function CodeBoxPage() {
  return (
    <>
      <JsonLd data={codeboxSchema} />
      <PageHeader
        crumbs={[pages.codebox]}
        pattern="stack"
        title="An interactive learning platform with a coding sandbox and AI assistant"
        lede="ByteWyn CodeBox is a platform for creating, teaching and selling courses. Learners watch a lesson, change its parameters, run code beside it and ask an assistant that knows where they are."
      >
        <ButtonLink href={pages.contact.path} className="mt-9">
          Request a walkthrough
        </ButtonLink>
      </PageHeader>

      <Section tone="white" className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <SectionHead
          eyebrow="The difference"
          title="How CodeBox differs from a video course platform"
          lede="Watching is the first step. Switch between the two to see how a learner's session changes when the lesson can be touched, run and questioned."
        />
        <Reveal>
          <Compare />
        </Reveal>
      </Section>

      <Section tone="navy">
        <SectionHead
          eyebrow="Two applications"
          title={"One for those who teach.\nOne for those who learn."}
          className="mb-12"
        />
        <Reveal>
          <AppTabs />
        </Reveal>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Coding Sandbox and Inline AI"
          title="Highlight a line. Ask what it does."
          lede="A notebook-style environment beside every lesson. Educators provide starter code; learners modify and run it locally through the desktop app, with runtimes and packages managed for them. Advanced programmes can run supported small AI models locally."
        />
        <div className="mt-14 grid items-start gap-6 lg:grid-cols-2">
          <Reveal className="min-w-0">
            <InlineAi />
          </Reveal>
          <Reveal delay={100} className="min-w-0">
            <BotDemo />
          </Reveal>
        </div>
      </Section>

      <Section tone="navy">
        <SectionHead
          eyebrow="Board to learner"
          title="Try the trigger yourself"
          lede="Press the button on the educator's Board. The component lands in the learner's view, ready to explore."
        />
        <Reveal className="mt-12">
          <BoardSync />
        </Reveal>
      </Section>

      <Section className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <SectionHead
          eyebrow="Localisation"
          title="English, Tamil and Hindi"
          lede="The interface and ByteWyn BOT follow the learner's preferred language. Course content availability in each language depends on the educator and programme."
        />
        <Reveal className="min-w-0">
          <LangDemo />
        </Reveal>
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow="CodeBox features" title="Thirteen capabilities, one platform" className="mb-14" />
        <FeatureBento />
        <Reveal className="mt-4 rounded-2xl border bg-card p-6 sm:p-8">
          <h3 className="text-lg">Course models CodeBox supports</h3>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {courseModels.map((model) => (
              <li key={model} className="rounded-md border px-3 py-2">
                {model}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Faq title="Questions about CodeBox" items={codeboxFaq} />
    </>
  );
}
