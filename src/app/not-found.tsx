import type { Metadata } from "next";
import { Lottie } from "@/components/brand/lottie";
import { ButtonLink } from "@/components/button-link";
import { pages } from "@/lib/pages";

export const metadata: Metadata = { title: "Page not found | ByteWyn Academy", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="shell grid items-center gap-12 py-20 lg:grid-cols-[1.4fr_1fr] lg:py-28">
      <div>
        <h1>We could not find that page</h1>
        <p className="mt-6 text-lg text-muted-foreground">The link may be old or mistyped.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={pages.home.path}>Go to the homepage</ButtonLink>
          <ButtonLink href={pages.programme.path} variant="secondary">
            See the AI programme
          </ButtonLink>
        </div>
      </div>
      <Lottie name="empty-state" className="mx-auto size-64" />
    </div>
  );
}
