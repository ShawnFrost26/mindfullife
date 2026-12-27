import { ArrowRight, CheckCircle2, Eye, HeartHandshake, ShieldCheck } from "lucide-react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { EditorialVisual } from "@/components/editorial-visual";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { QualificationList } from "@/components/qualification-list";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "About Dr Sumona Paul | Mindful Life",
  description:
    "Learn about Dr Sumona Paul's medical and healthcare background and the values behind Mindful Life.",
  path: "/about",
});

const coreValues = [
  {
    title: "Respect",
    description:
      "Every person's experience deserves to be heard with openness, care and dignity.",
    Icon: HeartHandshake,
  },
  {
    title: "Clarity",
    description:
      "People feel supported when they understand what each offering focuses on and how local specialists can complement it.",
    Icon: Eye,
  },
  {
    title: "Practicality",
    description:
      "Guidance is grounded in everyday life, family contexts and workplace realities.",
    Icon: CheckCircle2,
  },
  {
    title: "Responsibility",
    description:
      "Educational content is thoughtfully prepared, communicated with care, and respectful of personal privacy.",
    Icon: ShieldCheck,
  },
] as const;

const serviceCategories = [
  {
    label: "Psychoeducation",
    detail:
      "Accessible, evidence-informed learning designed to help individuals, parents and caregivers understand concerns clearly and plan thoughtful next steps.",
  },
  {
    label: "Coaching & structured guidance",
    detail:
      "Goal-oriented conversations focused on everyday strategies, communication habits, boundaries and practical routines.",
  },
  {
    label: "Counselling",
    detail:
      "A defined supportive service where scope, expectations and suitability are agreed collaboratively before sessions begin.",
  },
  {
    label: "Wellness education",
    detail:
      "Practical learning around rest, emotional resilience and sustainable lifestyle habits to support daily well-being.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <PageHero
        eyebrow={`About ${siteConfig.doctor.publicName}`}
        title="A thoughtful, informed approach to life's personal and family challenges."
        description="Mindful Life with Dr Sumona is a space for individuals and families to explore relationship, parenting, caregiving and workplace well-being concerns with care, respect and practical guidance."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        surface="ivory"
      />

      {/* Professional Introduction & Biography */}
      <section
        aria-labelledby="profile-heading"
        className="bg-paper py-16 sm:py-22 lg:py-26"
      >
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="mx-auto w-full max-w-[340px] lg:sticky lg:top-24 lg:col-span-4 lg:max-w-none">
              {/* TODO: Replace with client-approved portrait of Dr Sumona Paul */}
              <EditorialVisual variant="portrait-placeholder" />
            </div>

            <div className="lg:col-span-8">
              <SectionHeading
                id="profile-heading"
                eyebrow="Professional Profile"
                title={`Meet ${siteConfig.doctor.publicName}`}
              />

              <div className="mt-6 max-w-[65ch] space-y-5 text-base leading-[1.75] text-ink/90 sm:text-[1.0625rem]">
                <p>
                  {siteConfig.doctor.summary} Through Mindful Life, she aims to
                  make supportive conversations and accessible wellness
                  education available to individuals and families across India.
                </p>
                <p>
                  Her platform focuses on relationship alignment, positive
                  parenting, parent support, caregiver resilience, workplace
                  well-being and individual emotional resilience. The intention
                  is to offer a respectful space where people can understand
                  their concerns, explore practical approaches and identify when
                  additional or specialist care may add value.
                </p>
              </div>

              {/* Qualifications Block */}
              <div className="mt-12 rounded-[22px] border border-line bg-ivory p-6 sm:p-8">
                <h3 className="font-display text-[1.5rem] leading-snug text-ink sm:text-[1.7rem]">
                  Qualifications
                </h3>
                <QualificationList className="mt-5" showNote={false} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section
        aria-labelledby="values-heading"
        className="border-y border-line/80 bg-mist/50 py-16 sm:py-22 lg:py-26"
      >
        <Container>
          <SectionHeading
            id="values-heading"
            eyebrow="Guiding Principles"
            title="The values behind Mindful Life"
            description="Every conversation, resource and pathway on this platform is shaped around four practical commitments."
          />

          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="flex flex-col rounded-[20px] border border-line bg-paper p-6 sm:p-7 shadow-[0_1px_2px_rgba(46,38,61,0.03)]"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[14px] bg-mist text-primary">
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.65} />
                </div>
                <h3 className="font-display text-[1.4rem] leading-snug text-ink">
                  {title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.65] text-muted-ink">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Approach & Service Philosophy */}
      <section
        aria-labelledby="philosophy-heading"
        className="bg-ivory py-16 sm:py-22 lg:py-26"
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                id="philosophy-heading"
                eyebrow="Service Philosophy"
                title="Clear categories, honest boundaries"
                description="The word 'support' can mean different things in different situations. Before any session begins, the exact type, scope and limits of what is offered are explained clearly so you can make an informed choice."
              />

              <div className="mt-8">
                <Button href="/how-online-support-works" variant="secondary">
                  How Online Support Works
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {serviceCategories.map((category) => (
                  <div
                    key={category.label}
                    className="rounded-[18px] border border-line bg-paper p-6"
                  >
                    <h3 className="text-[1rem] font-semibold text-ink">
                      {category.label}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-muted-ink">
                      {category.detail}
                    </p>
                  </div>
                ))}
              </div>

              <Notice variant="info" className="mt-6">
                <p>
                  Whenever in-person medical, developmental or specialist
                  evaluation is helpful, we encourage partnering with qualified
                  local professionals.
                </p>
              </Notice>
            </div>
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <CTASection
        eyebrow="Next Steps"
        title="Explore the kind of support that may be right for you."
        description="Review our support areas to see what each offering focuses on, or send a general enquiry to start the conversation."
        primaryAction={{ label: "Explore Support", href: "/support" }}
        secondaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        tone="mist"
      />
    </>
  );
}
