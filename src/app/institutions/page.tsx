import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Section, SectionHead } from "@/components/section";
import { Audiences } from "@/components/sections/audiences";
import { Partnerships } from "@/components/sections/partnerships";
import { courseModels } from "@/content/codebox";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";

export const metadata = pageMetadata("institutions");

export default function InstitutionsPage() {
  return (
    <>
      <PageHeader
        crumbs={[pages.institutions]}
        pattern="grid"
        title="A teaching platform and AI programmes for colleges and coaching institutes"
        lede="Bring in a programme that ByteWyn Academy manages, or use CodeBox to create, deliver and sell your own courses."
      >
        <ButtonLink href="#enquire" className="mt-9">
          Start a conversation
        </ButtonLink>
      </PageHeader>

      <Section tone="white">
        <SectionHead eyebrow="Who we work with" title="Find your starting point" className="mb-14" />
        <Reveal>
          <Audiences />
        </Reveal>
      </Section>

      <Section tone="navy">
        <SectionHead
          eyebrow="Ways to work together"
          title="Five ways to work with ByteWyn"
          lede={
            <>
              Read more about the{" "}
              <Link href={pages.programme.path} className="text-link-inline">
                AI programme for colleges
              </Link>{" "}
              and the{" "}
              <Link href={pages.codebox.path} className="text-link-inline">
                CodeBox platform
              </Link>
              .
            </>
          }
          className="mb-14"
        />
        <Partnerships />
      </Section>

      <Section className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <SectionHead
          eyebrow="For creators and businesses"
          title="Sell the way you teach"
          lede="CodeBox supports multiple learning and commercial models, so delivery and monetisation live in one platform."
        />
        <Reveal>
          <ul className="grid grid-cols-2 gap-3">
            {courseModels.map((model, index) => (
              <li
                key={model}
                className="rounded-xl border bg-card p-4 text-[15px] font-semibold transition-transform duration-base ease-out-quint first:border-cobalt-500 first:bg-cobalt-500 first:text-white hover:-translate-y-1"
              >
                <span aria-hidden="true" className="mb-6 block font-mono text-[11px] font-normal opacity-80">
                  0{index + 1}
                </span>
                {model}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section tone="tint" id="enquire" className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead
          eyebrow="Enquire"
          title="Tell us what you want to teach"
          lede="Share a few details and we will come back with a plan that fits your learners."
        />
        <Reveal>
          <EnquiryForm />
        </Reveal>
      </Section>
    </>
  );
}
