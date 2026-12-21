import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Section, SectionHead } from "@/components/section";
import { MarkStory } from "@/components/sections/mark-story";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";

export const metadata = pageMetadata("about");

const values = [
  { title: "Smart", text: "Nothing decorative that doesn't carry meaning." },
  { title: "Structured", text: "Exact steps, clear levels, measurable progress." },
  { title: "Approachable", text: "Plain explanations, in the learner's own language." },
  { title: "Forward-thinking", text: "AI and modern tools, used where they help learning." },
];

const cardLink = "mt-6 inline-block font-semibold underline underline-offset-4 hover:no-underline";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[pages.about]}
        pattern="letter"
        title="ByteWyn Academy is an education company that builds its own technology"
        lede="We are based in Chennai. We deliver practical, interactive and AI-assisted learning, online and offline, starting with colleges in Tamil Nadu."
      />

      <Section className="grid gap-6 md:grid-cols-2">
        <Reveal className="rounded-2xl bg-cobalt-500 p-8 text-white sm:p-10">
          <p className="label-mono text-ice">The education provider</p>
          <h2 className="mt-6 text-3xl sm:text-3xl lg:text-4xl">ByteWyn Academy</h2>
          <p className="mt-4 leading-[1.7] text-ice">
            We design and deliver our own programmes, beginning with artificial intelligence. We combine
            good content, modern technology and human expertise to make learning more engaging, accessible
            and practical.
          </p>
          <Link href={pages.programme.path} className={cardLink}>
            Our AI programme for colleges
          </Link>
        </Reveal>
        <Reveal delay={100} className="dark rounded-2xl bg-navy p-8 text-white sm:p-10">
          <p className="label-mono text-sky">The technology platform</p>
          <h2 className="mt-6 text-3xl sm:text-3xl lg:text-4xl">ByteWyn CodeBox</h2>
          <p className="mt-4 leading-[1.7] text-mist">
            CodeBox is the technology behind those programmes. Institutions, coaching centres and
            independent educators can use the same tools to create, teach and sell their own courses.
          </p>
          <Link href={pages.codebox.path} className={cardLink}>
            What CodeBox does
          </Link>
        </Reveal>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="Our mark"
          title="Three parts, one idea"
          lede="Choose a part to see what it stands for."
          className="mb-14"
        />
        <Reveal>
          <MarkStory />
        </Reveal>
      </Section>

      <Section>
        <SectionHead eyebrow="How we work" title="Four words we hold ourselves to" className="mb-12" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 70} className="rounded-2xl border bg-card p-6">
              <span aria-hidden="true" className="font-mono text-[11px] text-cobalt-600">
                0{index + 1}
              </span>
              <h3 className="mt-10 text-2xl">{value.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-muted-foreground">{value.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <SectionHead
          eyebrow="Where we are heading"
          title="One place to create, deliver and experience education"
          lede="We want CodeBox to serve educators, institutions and independent creators across academic disciplines, while ByteWyn Academy continues to teach."
        />
        <Reveal className="mt-10">
          <ButtonLink href={pages.contact.path} variant="white">
            Talk to the ByteWyn team
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
