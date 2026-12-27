import { ArrowRight } from "lucide-react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { createPageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";

export const metadata = createPageMetadata({
  title: "Support Areas | Mindful Life with Dr Sumona",
  description:
    "Explore support for couples, parents, caregivers, working professionals and individuals seeking emotional resilience and well-being.",
  path: "/support",
});

const audiences: Record<string, string> = {
  "couples-parenting":
    "Engaged couples, newly married partners, couples navigating conflict or change, and parents seeking connection.",
  "child-development":
    "Parents and family caregivers looking to understand developmental, behavioural or emotional questions.",
  "caregivers-family":
    "Relatives caring for a person living with dementia or households supporting a loved one in emotional distress.",
  "workplace-wellbeing":
    "Employees, managers and professionals navigating ongoing work pressure, exhaustion or work-life strain.",
  "individual-wellness":
    "Adults seeking a thoughtful space to reflect on everyday stressors, coping skills and healthy routines.",
};

const serviceCategories = [
  {
    name: "Psychoeducation",
    description:
      "General, accessible learning to help you understand a topic clearly and think through thoughtful next steps.",
  },
  {
    name: "Coaching & structured guidance",
    description:
      "Goal-oriented support focused on everyday strategies, communication habits and sustainable routines.",
  },
  {
    name: "Counselling",
    description:
      "A defined supportive service where scope, focus and expectations are agreed collaboratively before beginning.",
  },
  {
    name: "Wellness education",
    description:
      "Practical learning around rest, routines, boundaries and emotional resilience for everyday well-being.",
  },
] as const;

export default function SupportOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Support Areas"
        title="Different challenges. A space to understand what support may help."
        description="Whether you are preparing for marriage, navigating parenting, caring for a family member or managing workplace pressure, the first step is understanding your situation. Explore the areas below to learn what each service may include."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Support Areas" },
        ]}
        actions={
          <>
            <Button href="/how-online-support-works" variant="primary" size="lg">
              How Online Support Works
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Make an Enquiry
            </Button>
          </>
        }
        surface="ivory"
      />

      {/* Support Philosophy Intro */}
      <section
        aria-labelledby="philosophy-heading"
        className="border-b border-line/80 bg-paper py-12 sm:py-16"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                id="philosophy-heading"
                eyebrow="Our Philosophy"
                title="Support with warmth and understanding."
                as="h2"
              />
            </div>
            <div className="space-y-4 text-base leading-[1.72] text-muted-ink lg:col-span-7">
              <p className="max-w-[65ch]">
                Life rarely fits neatly into one category. A working professional
                may also be supporting an ageing parent; a couple preparing for
                marriage may also be balancing family expectations. Rather than
                forcing a diagnosis, Mindful Life invites you to start with the
                area that feels closest to your everyday reality.
              </p>
              <p className="max-w-[65ch]">
                Before any session is arranged, the exact nature of the offering
                and whether online support is suitable are discussed clearly—so
                you always know what to expect.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Five Support Area Cards with Audience Details */}
      <section
        aria-labelledby="all-areas-heading"
        className="bg-ivory py-16 sm:py-22 lg:py-26"
      >
        <Container>
          <SectionHeading
            id="all-areas-heading"
            eyebrow="Five Areas of Support"
            title="Explore where you would like to begin"
            description="Select any area below to explore its focus, who it is designed for, and how local specialists can complement it."
          />

          <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {services.map((service, index) => (
              <div
                key={service.slug}
                className={
                  index < 2
                    ? "lg:col-span-3"
                    : index === services.length - 1
                      ? "md:col-span-2 lg:col-span-2"
                      : "lg:col-span-2"
                }
              >
                <div className="flex h-full flex-col gap-3">
                  <ServiceCard
                    title={service.title}
                    description={service.shortDescription}
                    href={service.href}
                    ctaLabel={service.ctaLabel}
                    iconName={service.iconName}
                    categoryLabel={service.categoryLabel}
                    className="flex-1"
                  />
                  <div className="rounded-[14px] border border-line/80 bg-mist/45 px-4 py-3 text-xs leading-relaxed text-muted-ink">
                    <span className="font-semibold text-ink">Often helpful for: </span>
                    {audiences[service.slug]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How to Choose & Service Boundary Distinction */}
      <section
        aria-labelledby="how-to-choose-heading"
        className="border-t border-line/80 bg-mist/50 py-16 sm:py-22 lg:py-24"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                id="how-to-choose-heading"
                eyebrow="How to Choose"
                title="Start wherever feels most comfortable."
                description="Simply share the broad area you would like to explore when making a general enquiry. Together we can clarify the right focus, scope and any complementary local resources before beginning."
              />

              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/how-online-support-works" variant="secondary">
                  Learn How Online Support Works
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {serviceCategories.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-[18px] border border-line bg-paper p-5 sm:p-6"
                  >
                    <h3 className="text-[0.98rem] font-semibold text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-muted-ink">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Notice
            variant="info"
            title="Choosing the right kind of support"
            className="mt-10"
          >
            <p>
              Each offering on Mindful Life—counselling, coaching,
              psychoeducation or wellness education—has its own distinct focus.
              Before any session begins, we confirm the exact format so your
              experience feels clear, collaborative and well-matched to your
              goals.
            </p>
          </Notice>
        </Container>
      </section>

      <CTASection
        eyebrow="General Enquiry"
        title="Ready to ask a simple question?"
        description="Send a general enquiry sharing the area of support you would like to explore and how to reach you."
        primaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        secondaryAction={{ label: "How Online Support Works", href: "/how-online-support-works" }}
        tone="ivory"
      />
    </>
  );
}
