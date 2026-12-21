import { ButtonLink } from "@/components/button-link";
import { BoardSync } from "@/components/demos/board-sync";
import { BotDemo } from "@/components/demos/bot-demo";
import { HeroNetwork } from "@/components/demos/hero-network";
import { TemperatureLab } from "@/components/demos/temperature-lab";
import { Reveal } from "@/components/reveal";
import { RiseText } from "@/components/rise-text";
import { Ruler } from "@/components/ruler";
import { Eyebrow, Section, SectionHead } from "@/components/section";
import { Audiences } from "@/components/sections/audiences";
import { FeatureBento, featureCount } from "@/components/sections/feature-bento";
import { FeatureMarquee } from "@/components/sections/feature-marquee";
import { LevelLadder } from "@/components/sections/level-ladder";
import { apps, featureGroups } from "@/content/codebox";
import { levels } from "@/content/programme";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";

export const metadata = pageMetadata("home");

/** `reading` is what the ruler shows on hover, taken from the same content as the count. */
const facts = [
  {
    count: levels.length,
    text: "levels in the AI programme",
    reading: levels.map((level) => level.stage).join(" → "),
  },
  {
    count: featureCount,
    text: "core capabilities in one platform",
    reading: `in ${featureGroups.length} groups`,
  },
  {
    count: apps.length,
    text: "applications: Creator Console and Learner Box",
    reading: apps.map((app) => app.name).join(" + "),
  },
  { count: 3, text: "languages: English, Tamil and Hindi", reading: "EN · TA · HI" },
];

export default function HomePage() {
  return (
    <>
      {/* Pulled up under the sticky header (h-18 plus its border) so the grid runs to the top of the page. */}
      <section className="relative -mt-[calc(4.5rem+1px)] overflow-hidden pt-[calc(4.5rem+1px)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brand-grid mask-[linear-gradient(to_bottom,black_40%,transparent)]"
        />
        <div className="shell relative grid items-center gap-12 py-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.15fr_1fr] lg:py-16">
          <div>
            <Eyebrow>ByteWyn Academy · Chennai</Eyebrow>
            <h1 className="mt-6">
              <RiseText
                text="AI programmes for colleges, and the learning platform they run on"
                accent={["AI", "programmes", "learning", "platform"]}
              />
            </h1>
            <p className="mt-7 max-w-[54ch] animate-settle leading-[1.7] text-muted-foreground md:text-lg">
              ByteWyn Academy teaches artificial intelligence to college students in Chennai and across
              Tamil Nadu. We deliver it on ByteWyn CodeBox, our own interactive learning platform, which
              institutes and educators can also use for their own courses.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={pages.programme.path}>See the AI programme</ButtonLink>
              <ButtonLink href={pages.codebox.path} variant="secondary">
                Explore CodeBox
              </ButtonLink>
            </div>
          </div>
          <div className="lg:pl-6">
            <HeroNetwork />
          </div>
        </div>
      </section>

      <dl className="shell mb-16 grid grid-cols-2 lg:grid-cols-4">
        {facts.map(({ count, text, reading }, index) => (
          <Reveal
            key={text}
            delay={index * 60}
            className="group flex flex-col-reverse justify-end border-t py-7 pr-4 even:pl-5 lg:not-first:border-l lg:not-first:pl-6"
          >
            <dt className="mt-2 flex flex-1 flex-col text-sm leading-normal text-muted-foreground">
              {text}
              {/* Pushed to the bottom, so the rulers line up when a label wraps. */}
              <Ruler value={count} units={count} reading={reading} className="mt-auto pt-5" />
            </dt>
            <dd className="origin-bottom-left font-display text-5xl font-extrabold tracking-[-0.04em] tabular-nums transition-[scale,color] duration-500 ease-out-quint group-hover:scale-110 group-hover:text-cobalt-500">
              {String(count).padStart(2, "0")}
            </dd>
          </Reveal>
        ))}
      </dl>

      <FeatureMarquee />

      <Section>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead
            eyebrow="Three-level AI programme"
            title="A three-level AI programme, from first principles to running models locally"
            lede="Take one level, a combination or all three. ByteWyn runs onboarding, teaching, assessments and reporting."
          />
          <Reveal className="shrink-0">
            <ButtonLink href={pages.programme.path}>How the programme works</ButtonLink>
          </Reveal>
        </div>
        <div className="mt-14">
          <LevelLadder linked />
        </div>
      </Section>

      <Section tone="white" className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <SectionHead
          eyebrow="Interactive Components"
          title={"Don't memorise it.\nMove it."}
          lede="Every component lets learners change inputs, parameters or settings and see the outcome in real time. This one shows how a language model chooses its next word. Drag the sliders."
        />
        <Reveal delay={100} className="min-w-0">
          <TemperatureLab />
        </Reveal>
      </Section>

      <Section tone="navy">
        <SectionHead
          eyebrow="ByteWyn Board"
          title={"Teach on one screen.\nIt appears on theirs."}
          lede="While recording or teaching live, the educator triggers an Interactive Component at a precise moment. It opens inside every learner's app, and they explore it on their own."
        />
        <Reveal delay={100} className="mt-14">
          <BoardSync />
        </Reveal>
      </Section>

      <Section className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal className="order-2 min-w-0 lg:order-1">
          <BotDemo />
        </Reveal>
        <div className="order-1 lg:order-2">
          <SectionHead
            eyebrow="ByteWyn BOT"
            title="An assistant that knows which lesson you're on"
            lede="ByteWyn BOT reads the context of the video or component a learner is exploring. They can ask for a simpler explanation, check an experiment's result, or get the answer in Tamil or Hindi."
          />
          <Reveal delay={150} className="mt-8">
            <ButtonLink href={pages.codebox.path} variant="secondary">
              How CodeBox works
            </ButtonLink>
          </Reveal>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHead
          eyebrow="Everything in CodeBox"
          title="Content, teaching, practice, community and income"
          lede="Conventional platforms are built around video. CodeBox combines teaching, hands-on practice, learner support and course sales in one platform."
        />
        <div className="mt-14">
          <FeatureBento />
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Who ByteWyn is for" title="One platform, four kinds of teaching" className="mb-14" />
        <Reveal>
          <Audiences />
        </Reveal>
        <Reveal className="mt-10">
          <ButtonLink href={pages.institutions.path} variant="secondary">
            Ways to work with us
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
