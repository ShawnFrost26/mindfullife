import { ArrowRight, Check, Lock, Monitor, PhoneCall, ShieldAlert, Wifi } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { ProcessSteps } from "@/components/process-steps";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "How Online Support Works | Mindful Life",
  description:
    "Understand the enquiry process, online session expectations, suitability, privacy and limitations before getting started.",
  path: "/how-online-support-works",
});

const processSteps = [
  {
    title: "Send a general enquiry",
    description:
      "Choose the broad area you would like to discuss and share your preferred way to be contacted. Do not submit detailed health records, reports or sensitive personal histories through the public website form.",
  },
  {
    title: "Clarify the service",
    description:
      "Before any session is arranged, the service provider should explain whether the proposed session is counselling, coaching, psychoeducation, wellness education or a medical consultation. Fees, duration, platform, cancellation arrangements and any relevant limits should also be explained.",
  },
  {
    title: "Check suitability",
    description:
      "The provider considers whether online support is appropriate or whether an in-person assessment, another professional, or a different service is more suitable. For medical teleconsultation, applicable professional guidelines and registration requirements must be followed.",
  },
  {
    title: "Agree on the next step",
    description:
      "If the service is suitable, the provider and participant agree on the session format and expectations. If it is not suitable, the participant should be directed towards a more appropriate service or referral pathway.",
  },
];

const serviceCategories = [
  {
    title: "Counselling",
    summary:
      "A defined professional supportive service. The provider's training, registration, ethical duties and exact scope must be confirmed before the service is represented publicly.",
  },
  {
    title: "Coaching",
    summary:
      "Goal-oriented, structured support within an agreed non-clinical scope—focused on everyday habits, communication or work-life patterns. Not a replacement for medical or psychological treatment.",
  },
  {
    title: "Psychoeducation",
    summary:
      "Accessible, evidence-informed information to improve understanding of a topic (for example, parenting, dementia caregiving or stress). Not an individual diagnosis or treatment plan.",
  },
  {
    title: "Wellness education",
    summary:
      "General learning around rest, routines, boundaries and emotional resilience to support everyday well-being. Does not replace clinical assessment when symptoms persist.",
  },
  {
    title: "Medical consultation",
    summary:
      "A medical professional service subject to applicable registration, consent, identity verification, record-keeping and telemedicine practice guidelines. Offered only where verified and approved.",
  },
] as const;

const sessionPrepItems = [
  {
    Icon: Lock,
    text: "Choose a private location where you can speak comfortably.",
  },
  {
    Icon: Wifi,
    text: "Use a reliable device and stable internet connection.",
  },
  {
    Icon: ShieldAlert,
    text: "Do not join while driving or in another unsafe situation.",
  },
  {
    Icon: PhoneCall,
    text: "Have an agreed way to reconnect if the call drops unexpectedly.",
  },
  {
    Icon: Monitor,
    text: "Ensure confidentiality and its limits are explained before the session begins.",
  },
];

const limitations = [
  "Online sessions may not allow all forms of physical examination, observation or formal assessment.",
  "Technology failures or limited privacy at the participant's location can affect the session.",
  "Local emergency response and in-person referral access vary by location.",
  "The provider may decline, pause or recommend stopping an online session if it is not appropriate or safe.",
  "In-person evaluation or specialist referral may be necessary instead of remote support.",
];

export default function HowOnlineSupportWorksPage() {
  const { immediate, teleManas } = siteConfig.emergency;

  return (
    <>
      <PageHero
        eyebrow="Process & Expectations"
        title="Know what to expect before you begin."
        description="Online sessions can make support more accessible, but they are not suitable for every concern. This page explains the general process, service categories, privacy considerations and boundaries that help keep support appropriate."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "How Online Support Works" },
        ]}
        actions={
          <>
            <Button href="/contact" variant="primary" size="lg">
              Make an Enquiry
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
            </Button>
            <Button href="/support" variant="secondary" size="lg">
              Explore Support Areas
            </Button>
          </>
        }
        surface="ivory"
      />

      {/* 1. What happens before a session (4-step process) */}
      <section
        aria-labelledby="process-heading"
        className="border-b border-line/80 bg-paper py-14 sm:py-20 lg:py-24"
      >
        <Container>
          <SectionHeading
            id="process-heading"
            eyebrow="Suggested Process"
            title="Four thoughtful steps before any session"
            description="Every step is designed to prioritise informed choice, clear expectations and suitability rather than rushing into a booking."
          />

          <ProcessSteps steps={processSteps} columns={2} className="mt-10" />
        </Container>
      </section>

      {/* 2. Distinct Service Categories (Never Interchangeable) */}
      <section
        aria-labelledby="categories-heading"
        className="border-b border-line/80 bg-mist/45 py-14 sm:py-20 lg:py-24"
      >
        <Container>
          <SectionHeading
            id="categories-heading"
            eyebrow="Understanding Service Types"
            title="Clear categories—not interchangeable labels"
            description="Different concerns call for different kinds of support. Before beginning, the exact nature of any proposed offering is explained clearly so you know what it includes and what it does not."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] border border-line bg-paper p-6"
              >
                <h3 className="font-display text-[1.4rem] leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-muted-ink">
                  {item.summary}
                </p>
              </div>
            ))}

            <div className="flex flex-col justify-between rounded-[20px] border border-lavender/45 bg-ivory p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  Suitability Check
                </p>
                <h3 className="mt-2 font-display text-[1.35rem] leading-snug text-ink">
                  Online is not right for every concern
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-muted-ink">
                  Where an in-person examination, formal assessment or crisis
                  intervention is needed, the right step is a referral to an
                  appropriately qualified local provider.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Preparation, Privacy & Limitations */}
      <section className="bg-ivory py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Preparation & Privacy */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Online Session Preparation"
                title="Creating a safe, private setting"
                description="A few simple steps help make an online conversation more comfortable and protect your privacy."
              />

              <ul className="mt-8 space-y-3.5">
                {sessionPrepItems.map(({ Icon, text }) => (
                  <li
                    key={text}
                    className="flex items-start gap-3.5 rounded-[16px] border border-line bg-paper p-4 text-[0.95rem] leading-relaxed text-ink/90"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-mist text-primary">
                      <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="pt-1">{text}</span>
                  </li>
                ))}
              </ul>

              <Notice variant="info" title="Privacy, confidentiality & minors" className="mt-6">
                <p>
                  Confidentiality and its limits—including situations involving
                  safety risks—should be explained clearly before any session
                  begins. For support involving a minor, the consent, assent,
                  safeguarding and parent/guardian verification process must be
                  defined before offering the service.
                </p>
              </Notice>
            </div>

            {/* Limitations & Referrals */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-[22px] border border-line bg-paper p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Limitations &amp; Referrals
                </p>
                <h2 className="mt-3 font-display text-[1.6rem] leading-snug text-ink">
                  What online support cannot replace
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {limitations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.95rem] leading-[1.65] text-muted-ink"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mist text-primary">
                        <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Notice variant="urgent" title="Emergency warning">
                <p>
                  This website and its enquiry form are not monitored for
                  emergencies. If you or someone else is in immediate danger,
                  contact local emergency services or attend the nearest
                  emergency department. In India, call{" "}
                  <a href={immediate.href} className="font-semibold underline underline-offset-4">
                    {immediate.number}
                  </a>{" "}
                  for immediate emergencies. For mental health support,
                  Government of India&apos;s Tele-MANAS service can be reached
                  at{" "}
                  <a href={teleManas.href} className="font-semibold underline underline-offset-4">
                    {teleManas.number}
                  </a>
                  ; it is not a replacement for emergency response when there is
                  immediate danger.{" "}
                  <Link href="/emergency-support" className="font-semibold underline underline-offset-4">
                    Emergency Support page
                  </Link>
                  .
                </p>
              </Notice>

              <Notice variant="draft" title="Operational details pending client confirmation">
                <p className="text-xs leading-relaxed sm:text-[0.8125rem]">
                  Before launch, the client must confirm exact service types,
                  online session platform, consent and identity-verification
                  process, record-keeping, privacy controls, referral network,
                  geographical availability, fees and cancellation arrangements.
                </p>
              </Notice>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Next Step"
        title="Ready to ask about suitability?"
        description="Send a general enquiry sharing only the broad area you would like to explore. Please do not include sensitive health histories or urgent details."
        primaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        secondaryAction={{ label: "Explore Support Areas", href: "/support" }}
        note="This website is not an emergency service. For urgent help, visit the Emergency Support page."
        tone="mist"
      />
    </>
  );
}
