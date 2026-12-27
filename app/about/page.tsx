import { ArrowRight, CheckCircle2, Eye, HeartHandshake, ShieldCheck } from "lucide-react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { EditorialVisual } from "@/components/editorial-visual";
import { EmergencySupportLink } from "@/components/emergency-support-link";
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
      "Every person's experience deserves to be heard without assumptions or judgement.",
    Icon: HeartHandshake,
  },
  {
    title: "Clarity",
    description:
      "People should understand what a service offers, what it does not offer, and when a different kind of care may be needed.",
    Icon: Eye,
  },
  {
    title: "Practicality",
    description:
      "Guidance should be relevant to everyday life, family contexts and workplace realities.",
    Icon: CheckCircle2,
  },
  {
    title: "Responsibility",
    description:
      "Educational content should be reviewed, claims should be proportionate, and privacy should be treated with care.",
    Icon: ShieldCheck,
  },
] as const;

const serviceCategories = [
  {
    label: "Psychoeducation",
    detail:
      "General, evidence-informed information to help individuals, parents and caregivers better understand a concern. Not an individual diagnosis or treatment plan.",
  },
  {
    label: "Coaching & structured guidance",
    detail:
      "Goal-oriented conversations within an agreed, non-clinical scope focused on everyday strategies, communication and routines. Not a replacement for medical or psychological treatment.",
  },
  {
    label: "Counselling",
    detail:
      "A defined supportive service whose exact scope, suitability and expectations are confirmed with the participant before sessions begin.",
  },
  {
    label: "Medical consultation",
    detail:
      "A medical professional service subject to applicable registration, consent, identification, record-keeping and telemedicine requirements. Offered only where verified and approved.",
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
            <div className="mx-auto w-full max-w-[340px] lg:sticky lg:top-32 lg:col-span-4 lg:max-w-none">
              {/* TODO: Replace with client-approved portrait of Dr Sumona Paul */}
              <EditorialVisual
                variant="portrait-placeholder"
                caption="Approved profile photograph pending client confirmation."
              />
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
                  additional or specialist care may be appropriate.
                </p>
              </div>

              {/* Qualifications Block */}
              <div className="mt-12 rounded-[22px] border border-line bg-ivory p-6 sm:p-8">
                <h3 className="font-display text-[1.5rem] leading-snug text-ink sm:text-[1.7rem]">
                  Qualifications
                </h3>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted-ink">
                  Presented plainly as supplied for draft review, without
                  converting any diploma or background into an unverified
                  regulated designation.
                </p>

                <QualificationList className="mt-5" showNote={false} />

                <Notice
                  variant="draft"
                  title="Confirmation required before public launch"
                  className="mt-6"
                >
                  <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed sm:text-[0.8125rem]">
                    <li>
                      Exact award names and abbreviations as printed on
                      certificates.
                    </li>
                    <li>
                      Medical registration body and registration number, where
                      medical consultations are part of the launch scope.
                    </li>
                    <li>
                      Whether any additional registration is relevant to the
                      exact services delivered.
                    </li>
                    <li>Approved public designation and profile photograph.</li>
                  </ul>
                </Notice>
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

              <Notice variant="boundary" className="mt-6">
                <p>
                  Educational articles and online support sessions do not
                  replace in-person medical, developmental or specialist
                  assessment when needed, and this website is not an emergency
                  service.{" "}
                  <EmergencySupportLink
                    variant="inline"
                    label="Emergency Support"
                    className="ml-1"
                  />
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
        description="Review the support areas to see what each offering covers, or send a general enquiry without sharing sensitive health details."
        primaryAction={{ label: "Explore Support", href: "/support" }}
        secondaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        note="This website is not monitored for emergencies. If you need urgent help, call 112 in India or visit the Emergency Support page."
        tone="mist"
      />
    </>
  );
}
