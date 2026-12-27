import { ArrowRight, Check, Info } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { FaqAccordion, type FaqItem } from "@/components/faq-accordion";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceVisual } from "@/components/service-visual";
import { SupportServiceNav } from "@/components/support-service-nav";

interface ServicePageLayoutProps {
  slug: string;
  breadcrumbLabel: string;
  categoryLabel: string;
  heroTitle: string;
  heroDescription: string;
  primaryCtaLabel?: string;
  secondaryCta?: { label: string; href: string };
  visualCaption?: string;
  children?: ReactNode;
  situationsTitle?: string;
  situations: string[];
  coversTitle?: string;
  covers: string[];
  limitationsTitle?: string;
  limitations: string[];
  boundaryNote?: ReactNode;
  referralTitle?: string;
  referralBody: ReactNode;
  faqs: FaqItem[];
  ctaTitle: string;
  ctaDescription: string;
  ctaNote?: string;
}

/**
 * Shared editorial layout template for all 5 individual Support Area pages.
 * Uses warm, positive, reassuring scope framing while keeping collaborative-care
 * pathways clear and honest.
 */
export function ServicePageLayout({
  slug,
  breadcrumbLabel,
  categoryLabel,
  heroTitle,
  heroDescription,
  primaryCtaLabel = "Make an Enquiry",
  secondaryCta = { label: "How Online Support Works", href: "/how-online-support-works" },
  visualCaption,
  children,
  situationsTitle = "Situations visitors often relate to",
  situations,
  coversTitle = "What this support may include",
  covers,
  limitationsTitle = "Focused scope & collaborative care",
  limitations,
  boundaryNote,
  referralTitle = "Working alongside local specialists",
  referralBody,
  faqs,
  ctaTitle,
  ctaDescription,
  ctaNote,
}: ServicePageLayoutProps) {
  return (
    <>
      {/* 1. Unique Hero */}
      <PageHero
        eyebrow={categoryLabel}
        title={heroTitle}
        description={heroDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Support Areas", href: "/support" },
          { label: breadcrumbLabel },
        ]}
        actions={
          <>
            <Button href="/contact" variant="primary" size="lg">
              {primaryCtaLabel}
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
            </Button>
            <Button href={secondaryCta.href} variant="secondary" size="lg">
              {secondaryCta.label}
            </Button>
          </>
        }
        aside={<ServiceVisual slug={slug} caption={visualCaption} />}
        surface="ivory"
      />

      {/* 2. Page-specific core content sections */}
      {children}

      {/* 3. Common situations visitors may relate to */}
      <section
        aria-labelledby="situations-heading"
        className="border-t border-line/80 bg-mist/45 py-14 sm:py-20 lg:py-24"
      >
        <Container>
          <SectionHeading
            id="situations-heading"
            eyebrow="Recognising Your Context"
            title={situationsTitle}
            description="Examples of everyday experiences people bring into conversations in this area."
          />

          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {situations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-[16px] border border-line bg-paper p-5 text-[0.95rem] leading-[1.6] text-ink/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-lavender"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. Scope & Collaborative Care */}
      <section
        aria-labelledby="scope-heading"
        className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24"
      >
        <Container>
          <SectionHeading
            id="scope-heading"
            eyebrow="Scope & Focus"
            title="Clear expectations before you begin"
            description="Support feels most comfortable when you know the purpose and focus from the start."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* What it may include */}
            <div className="rounded-[22px] border border-line bg-ivory p-6 sm:p-8">
              <h3 className="font-display text-[1.45rem] leading-snug text-ink">
                {coversTitle}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {covers.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.95rem] leading-[1.62] text-ink/90"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mist text-primary">
                      <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Focused scope & collaborative care */}
            <div className="rounded-[22px] border border-line bg-paper p-6 sm:p-8">
              <h3 className="font-display text-[1.45rem] leading-snug text-ink">
                {limitationsTitle}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {limitations.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.95rem] leading-[1.62] text-muted-ink"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-mist/60 text-primary">
                      <Info aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {boundaryNote ? (
            <div className="mt-6 text-sm leading-relaxed text-muted-ink">
              {boundaryNote}
            </div>
          ) : null}

          {/* 5. Collaborative Specialist Guidance */}
          <div className="mt-10">
            <Notice variant="info" title={referralTitle}>
              <div className="space-y-2">{referralBody}</div>
            </Notice>
          </div>
        </Container>
      </section>

      {/* 6. Relevant FAQs */}
      <section
        aria-labelledby="faq-heading"
        className="border-t border-line/80 bg-ivory py-14 sm:py-20 lg:py-24"
      >
        <Container size="narrow">
          <SectionHeading
            id="faq-heading"
            eyebrow="Common Questions"
            title="Helpful things to know"
          />

          <FaqAccordion items={faqs} className="mt-8" />
        </Container>
      </section>

      {/* 7. Enquiry CTA */}
      <CTASection
        eyebrow="General Enquiry"
        title={ctaTitle}
        description={ctaDescription}
        primaryAction={{ label: primaryCtaLabel, href: "/contact" }}
        secondaryAction={{ label: "How Online Support Works", href: "/how-online-support-works" }}
        note={ctaNote}
        tone="mist"
      />

      {/* 8. Cross-links to other support areas */}
      <SupportServiceNav currentSlug={slug} />
    </>
  );
}
