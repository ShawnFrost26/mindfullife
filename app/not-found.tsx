import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { EmergencySupportLink } from "@/components/emergency-support-link";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Page Not Found | Mindful Life with Dr Sumona",
  description: "The requested page could not be found.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container size="narrow" className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mx-auto mt-4 max-w-[52ch] text-base leading-[1.7] text-muted-ink">
          The link may have moved or is still being prepared. You can return to
          the home page or explore the available support areas below.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Button href="/" variant="primary">
            Go to Home
          </Button>
          <Button href="/support" variant="secondary">
            Explore Support Areas
          </Button>
        </div>
        <div className="mt-8">
          <EmergencySupportLink variant="inline" />
        </div>
      </Container>
    </section>
  );
}
