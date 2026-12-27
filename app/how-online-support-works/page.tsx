import { ArrowRight, Check, Lock, Monitor, PhoneCall, ShieldCheck, Wifi } from "lucide-react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { ProcessSteps } from "@/components/process-steps";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "How Online Support Works | Mindful Life",
  description:
    "Understand the enquiry process, online session expectations, suitability and privacy before getting started.",
  path: "/how-online-support-works",
});

const processSteps = [
  {
    title: "Send a general enquiry",
    description:
      "Choose the broad area you would like to explore and share your preferred way to be contacted. A simple note is all you need to begin.",
  },
  {
    title: "Clarify the service",
    description:
      "Before any session is arranged, we explain clearly whether the focus is counselling, coaching, psychoeducation, wellness education or a medical consultation—along with Google Meet session details, scheduling and format.",
  },
  {
    title: "Confirm suitability",
    description:
      "Together we consider whether online support feels like the best fit or whether an in-person assessment or local specialist adds stronger support.",
  },
  {
    title: "Agree on the next step",
    description:
      "Move forward with a comfortable, clear plan—or connect with complementary local resources suited to your needs.",
  },
];

const serviceCategories = [
  {
    title: "Counselling",
    summary:
      "A defined professional supportive service where scope, expectations and ethical care are clarified clearly before sessions begin.",
  },
  {
    title: "Coaching",
    summary:
      "Goal-oriented, structured support focused on everyday habits, communication, boundaries and work-life patterns.",
  },
  {
    title: "Psychoeducation",
    summary:
      "Accessible, evidence-informed learning to deepen understanding of topics like parenting, dementia caregiving or everyday stress.",
  },
  {
    title: "Wellness education",
    summary:
      "Practical learning around rest, routines, boundaries and emotional resilience to support daily well-being.",
  },
  {
    title: "Medical consultation",
    summary:
      "A medical professional service guided by applicable registration, consent and telemedicine standards when appropriate.",
  },
] as const;

const sessionPrepItems = [
  {
    Icon: Lock,
    text: "Choose a calm, private space where you can speak comfortably.",
  },
  {
    Icon: Wifi,
    text: "Use a reliable device and steady internet connection with a browser or the Google Meet app.",
  },
  {
    Icon: ShieldCheck,
    text: "Join from a stationary, restful place where you can give yourself full attention.",
  },
  {
    Icon: PhoneCall,
    text: "Keep a simple backup plan handy to reconnect if a call pauses.",
  },
  {
    Icon: Monitor,
    text: "Review confidentiality and session expectations together before beginning.",
  },
];

const collaborativeNotes = [
  "Online sessions offer flexible, comfortable access from your own space.",
  "When physical examination, formal testing or in-person observation adds value, we encourage partnering with local specialists.",
  "Good lighting, audio and a quiet environment help make every conversation feel grounded and smooth.",
  "Your comfort and suitability guide the pace—we regularly check in on what works best for you.",
];

export default function HowOnlineSupportWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Process & Expectations"
        title="Know what to expect before you begin."
        description="Online sessions offer a calm, accessible way to explore support. Here is how the process works, the distinct categories we offer, and how we help you prepare comfortably."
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
            eyebrow="Simple Process"
            title="Four thoughtful steps before any session"
            description="Every step is designed to prioritise informed choice, clear expectations and personal comfort."
          />

          <ProcessSteps steps={processSteps} columns={2} className="mt-10" />
        </Container>
      </section>

      {/* 2. Distinct Service Categories */}
      <section
        aria-labelledby="categories-heading"
        className="border-b border-line/80 bg-mist/45 py-14 sm:py-20 lg:py-24"
      >
        <Container>
          <SectionHeading
            id="categories-heading"
            eyebrow="Understanding Service Types"
            title="Clear, distinct forms of support"
            description="Different goals call for different kinds of support. Before beginning, we explain the exact focus so you step in with full clarity."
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
                  Tailored Fit
                </p>
                <h3 className="mt-2 font-display text-[1.35rem] leading-snug text-ink">
                  Always guided by what serves you best
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-muted-ink">
                  Whenever in-person evaluation or a dedicated local specialist
                  adds extra value, we encourage and support that connection.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Preparation, Privacy & Collaborative Care */}
      <section className="bg-ivory py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Online Session Preparation"
                title="Creating a calm, private setting"
                description="A few simple steps help make every online conversation comfortable and respectful of your privacy."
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

              <Notice variant="info" title="Privacy, confidentiality & families" className="mt-6">
                <p>
                  Confidentiality and session expectations are shared clearly
                  before you begin. For support involving younger family
                  members, thoughtful parent and guardian consent processes help
                  keep everyone supported and informed.
                </p>
              </Notice>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-[22px] border border-line bg-paper p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Getting the Most from Online Support
                </p>
                <h2 className="mt-3 font-display text-[1.6rem] leading-snug text-ink">
                  Flexible care alongside local specialists
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {collaborativeNotes.map((item) => (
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
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Next Step"
        title="Ready to start the conversation?"
        description="Send a general enquiry sharing the broad area you would like to explore and how to reach you."
        primaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        secondaryAction={{ label: "Explore Support Areas", href: "/support" }}
        tone="mist"
      />
    </>
  );
}
