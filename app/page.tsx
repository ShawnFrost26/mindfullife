import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { EditorialVisual } from "@/components/editorial-visual";
import { EmergencySupportLink } from "@/components/emergency-support-link";
import { Notice } from "@/components/notice";
import { QualificationList } from "@/components/qualification-list";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TrustStrip } from "@/components/trust-strip";
import { getDiversePreviewArticles } from "@/lib/articles";
import { createPageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Mindful Life with Dr Sumona | Relationship, Family & Wellness Support",
  description:
    "Explore supportive online sessions, family guidance, caregiver support and workplace well-being resources with Dr Sumona Paul. For individuals and families across India.",
  path: "/",
});

const approachSteps = [
  {
    number: "01",
    title: "Begin with context",
    text: "Understand what is happening in your circumstances without judgement or pressure to label your experience.",
  },
  {
    number: "02",
    title: "Clarify scope & suitability",
    text: "Distinguish clearly between counselling, coaching, psychoeducation or wellness education, and whether online support fits.",
  },
  {
    number: "03",
    title: "Agree on a realistic next step",
    text: "Focus on practical, respectful ways forward—or identify when an in-person or specialist referral is more appropriate.",
  },
] as const;

export default function HomePage() {
  const featuredServicesPrimary = services.slice(0, 2);
  const featuredServicesSecondary = services.slice(2, 5);
  const featuredArticles = getDiversePreviewArticles(3);

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-line/80 bg-ivory py-12 sm:py-18 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Mindful Life with Dr Sumona
              </p>

              <h1 className="font-display text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-balance text-ink sm:text-[3rem] lg:text-[3.65rem]">
                Support for the relationships, responsibilities and transitions
                that shape your life.
              </h1>

              <p className="mt-6 max-w-[58ch] text-base leading-[1.72] text-muted-ink sm:text-[1.125rem]">
                Life can ask a lot of us—as partners, parents, caregivers and
                professionals. Mindful Life offers a thoughtful space to explore
                challenges, build practical coping skills and move forward with
                greater understanding.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Button href="/support" variant="primary" size="lg">
                  Explore Support
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                </Button>
                <Button href="/about" variant="secondary" size="lg">
                  About Dr Sumona
                </Button>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-muted-ink">
                Online support and educational resources for individuals and
                families across India.
              </p>
            </div>

            <div className="lg:col-span-5">
              {/* TODO: Replace with client-approved natural-light editorial photograph */}
              <EditorialVisual variant="hero" />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Trust Strip */}
      <TrustStrip />

      {/* 3. Support Areas — Balanced asymmetrical 2 + 3 editorial grid */}
      <section
        aria-labelledby="support-areas-heading"
        className="bg-ivory py-16 sm:py-22 lg:py-28"
      >
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              id="support-areas-heading"
              eyebrow="Support Areas"
              title="Find the support that speaks to you"
              description="Different stages of life bring different pressures. Explore the area that feels closest to what you or your family are navigating."
            />
            <Button
              href="/support"
              variant="text"
              className="shrink-0 self-start text-[0.95rem] lg:self-end"
            >
              View all support areas
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
            </Button>
          </div>

          <div className="mt-11 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-6">
            {featuredServicesPrimary.map((service) => (
              <div key={service.slug} className="lg:col-span-3">
                <ServiceCard
                  title={service.title}
                  description={service.shortDescription}
                  href={service.href}
                  ctaLabel={service.ctaLabel}
                  iconName={service.iconName}
                  className="bg-paper sm:p-8"
                />
              </div>
            ))}

            {featuredServicesSecondary.map((service) => (
              <div key={service.slug} className="lg:col-span-2">
                <ServiceCard
                  title={service.title}
                  description={service.shortDescription}
                  href={service.href}
                  ctaLabel={service.ctaLabel}
                  iconName={service.iconName}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Our Approach */}
      <section
        aria-labelledby="approach-heading"
        className="border-y border-line/80 bg-mist/55 py-16 sm:py-22 lg:py-28"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-5">
              {/* TODO: Replace with approved calm editorial illustration or natural-light photo */}
              <EditorialVisual variant="approach" />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <SectionHeading
                id="approach-heading"
                eyebrow="A Thoughtful Approach, Centred on You"
                title="Support should begin with understanding—not judgement."
                description="There is no single way to navigate relationships, family responsibilities or work-related stress. The first step is to understand what is happening in your circumstances, what kind of support may be appropriate, and whether an online session is suitable. The approach is collaborative, respectful and mindful of individual needs."
              />

              <ol className="mt-8 space-y-5 border-t border-lavender/30 pt-8">
                {approachSteps.map((step) => (
                  <li key={step.number} className="flex items-start gap-4">
                    <span className="mt-0.5 font-display text-lg leading-none text-primary">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-[0.98rem] font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1 max-w-[56ch] text-sm leading-[1.65] text-muted-ink">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-9">
                <Button href="/how-online-support-works" variant="secondary" size="lg">
                  Learn How Online Support Works
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Meet Dr Sumona Paul */}
      <section
        aria-labelledby="meet-doctor-heading"
        className="bg-paper py-16 sm:py-22 lg:py-28"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="mx-auto w-full max-w-[340px] lg:col-span-4 lg:max-w-none">
              {/* TODO: Replace with client-approved portrait of Dr Sumona Paul (docs/03, docs/06) */}
              <EditorialVisual
                variant="portrait-placeholder"
                caption="Profile photography will be added after client approval."
              />
            </div>

            <div className="lg:col-span-8">
              <SectionHeading
                id="meet-doctor-heading"
                eyebrow={`Meet ${siteConfig.doctor.publicName}`}
                title="A medical and healthcare perspective, with a focus on the human experience."
                description={
                  <p>
                    {siteConfig.doctor.summary} Her professional interests for
                    this platform include relationships, parenting, caregiver
                    support, workplace well-being and emotional resilience.
                  </p>
                }
              />

              <div className="mt-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-ink">
                  Supplied Qualifications
                </p>
                <QualificationList compact showNote={false} />
                <p className="mt-3 max-w-[65ch] text-xs leading-relaxed text-muted-ink">
                  Exact certificate wording and any applicable registration
                  details are pending client confirmation before public launch.
                </p>
              </div>

              <div className="mt-9">
                <Button href="/about" variant="primary" size="lg">
                  Read About Dr Sumona
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Resources Preview */}
      <section
        aria-labelledby="resources-preview-heading"
        className="border-t border-line/80 bg-ivory py-16 sm:py-22 lg:py-28"
      >
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              id="resources-preview-heading"
              eyebrow="Learn, Reflect and Take a Next Step"
              title="Small insights can open up new ways of thinking."
              description="Explore accessible articles and resources on relationships, parenting, caregiving and workplace well-being. Content is intended for general education and should not replace individual professional assessment or care."
            />
            <Button
              href="/resources"
              variant="text"
              className="shrink-0 self-start text-[0.95rem] lg:self-end"
            >
              Browse Resources
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {featuredArticles.map((article) => (
              <ArticleCard
                key={article.slug}
                title={article.title}
                summary={article.summary}
                pillar={article.pillar}
                href={`/resources/${article.slug}`}
                reviewStatus={article.reviewStatus}
                publishedAt={article.publishedAt}
              />
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-muted-ink">
            Note: Resource entries shown above are editorial draft outlines from
            our starter plan and are awaiting clinical review prior to
            publication.
          </p>
        </Container>
      </section>

      {/* 7. Enquiry CTA */}
      <CTASection
        eyebrow="A First Conversation"
        title="Not sure where to begin?"
        description="You can send a general enquiry and share which area of support you would like to know more about. Please do not include detailed medical history or urgent information in the website form."
        primaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        secondaryAction={{ label: "How Online Support Works", href: "/how-online-support-works" }}
        tone="mist"
      />

      {/* 8. Closing Emergency Disclaimer */}
      <section aria-label="Service limitations and emergency notice" className="bg-ivory py-10 sm:py-12">
        <Container size="narrow">
          <Notice variant="boundary" title="Important notice on online support">
            <p>
              Online support may not be suitable for every concern. This website
              is not an emergency service. If you or someone else is in
              immediate danger, please call{" "}
              <a
                href={siteConfig.emergency.immediate.href}
                className="font-semibold text-primary underline underline-offset-4 hover:text-ink"
              >
                {siteConfig.emergency.immediate.number}
              </a>{" "}
              or go to the nearest emergency department.{" "}
              <EmergencySupportLink
                variant="inline"
                label="Visit Emergency Support"
                className="ml-1"
              />
            </p>
          </Notice>
        </Container>
      </section>
    </>
  );
}
