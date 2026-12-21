import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";

export const metadata = pageMetadata("contact");

// Email and phone appear once they are filled in in src/lib/site.ts.
const details = [
  { Icon: MapPin, label: "Based in", value: `${site.city}, ${site.region}` },
  { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { Icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
].filter((detail) => detail.value);

const reading = [
  { label: "Questions colleges ask about the AI programme", path: pages.programme.path },
  { label: "CodeBox features and languages", path: pages.codebox.path },
  { label: "Ways to work with ByteWyn", path: pages.institutions.path },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[pages.contact]}
        pattern="bracket"
        title="Contact ByteWyn Academy"
        lede="Principals, heads of department, training managers and independent educators: tell us about your learners and we will reply with a plan."
      />
      <section className="shell grid items-start gap-10 pb-24 lg:grid-cols-[1.3fr_0.7fr]">
        <EnquiryForm />
        <div>
          <address className="space-y-3 not-italic">
            {details.map(({ Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4 rounded-xl border bg-card p-5">
                <span className="grid size-10 place-items-center rounded-md bg-secondary">
                  <Icon aria-hidden="true" className="size-5 text-cobalt-500" />
                </span>
                <div>
                  <p className="text-[13px] text-muted-foreground">{label}</p>
                  <p className="font-semibold">{href ? <a href={href}>{value}</a> : value}</p>
                </div>
              </div>
            ))}
          </address>
          <h2 className="mt-10 text-xl sm:text-xl lg:text-xl">Before you write</h2>
          <ul className="mt-3 divide-y border-y">
            {reading.map(({ label, path }) => (
              <li key={path}>
                <Link
                  href={path}
                  className="group flex items-center justify-between gap-4 py-4 text-[15px] font-medium transition-colors duration-fast hover:text-link"
                >
                  {label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-cobalt-500 transition-transform duration-base ease-out-quint group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
