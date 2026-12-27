import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ServicePageLayout } from "@/components/service-page-layout";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Individual Wellness & Emotional Resilience | Mindful Life",
  description:
    "Explore individual wellness sessions focused on coping skills, emotional resilience and healthy lifestyle integration.",
  path: "/support/individual-wellness",
});

const focusAreas = [
  "Emotional awareness and self-reflection.",
  "Everyday stress and coping strategies.",
  "Healthy routines and lifestyle integration.",
  "Communication and personal boundaries.",
  "Navigating transitions and competing responsibilities.",
  "Connecting with specialist support whenever helpful.",
];

const distinctions = [
  {
    title: "Psychoeducation",
    text: "Accessible learning to build understanding of everyday stress, coping and emotional patterns.",
  },
  {
    title: "Structured coaching",
    text: "Goal-oriented reflection focused on realistic routines, boundaries and personal habits.",
  },
  {
    title: "Counselling",
    text: "A defined supportive service where scope and expectations are agreed warmly prior to beginning.",
  },
  {
    title: "Wellness education",
    text: "Practical ideas supporting rest, resilience and healthy lifestyle integration.",
  },
] as const;

export default function IndividualWellnessPage() {
  return (
    <ServicePageLayout
      slug="individual-wellness"
      breadcrumbLabel="Individual Wellness"
      categoryLabel="Individual Wellness & Resilience Support"
      heroTitle="Make space to understand yourself and nurture everyday resilience."
      heroDescription="Individual wellness sessions offer a calm space to reflect on daily life, strengthen coping skills and build routines that support lasting emotional well-being."
      situations={[
        "Juggling several life roles and wanting quiet space to pause and reflect.",
        "Building healthier everyday habits around rest, routines and personal energy.",
        "Navigating personal transitions, changing priorities or new chapters.",
        "Practising clearer communication and supportive personal boundaries.",
        "Strengthening practical coping skills shaped around real life.",
        "Exploring whether wellness support or specialist input fits your goals best.",
      ]}
      covers={[
        "One-to-one space focused on emotional awareness, self-reflection and everyday coping skills.",
        "Exploring realistic routines and healthy lifestyle integration that fit daily life.",
        "Communication, personal boundaries and navigating transitions.",
        "Thoughtful clarity on complementary local or specialist resources whenever helpful.",
      ]}
      limitations={[
        "Each offering—psychoeducation, structured coaching, counselling and wellness education—has its own clear purpose, confirmed with you before beginning.",
        "Designed to complement clinical or specialist care whenever deeper individual assessment adds value.",
        "Centred on steady, sustainable habits tailored to your pace and priorities.",
        "Begins with a warm, open conversation about what feels most supportive right now.",
      ]}
      referralBody={
        <p>
          Whenever diagnostic evaluation, medication review or in-person
          clinical care would support your goals best, partnering with an
          appropriately qualified local medical or mental health professional
          offers the strongest path forward.
        </p>
      }
      faqs={[
        {
          question: "How do I know which type of session fits me best?",
          answer:
            "Each format—wellness education, structured coaching, psychoeducation and counselling—serves a distinct purpose. We clarify the right focus together before any session begins.",
        },
        {
          question: "Can I reach out simply to explore my options?",
          answer:
            "Yes. Many people begin with a simple question about everyday stress, boundaries or transitions. Sharing just your broad area of interest is a great place to start.",
        },
        {
          question: "How are session details and scheduling shared?",
          answer:
            "Session formats, scheduling and availability are shared personally once you enquire, so everything feels clear before you decide.",
        },
        {
          question: "What if in-person support feels like a better fit?",
          answer:
            "We always encourage the setting that serves you best and happily point you towards suitable local pathways whenever in-person support adds value.",
        },
      ]}
      ctaTitle="A first step can be as simple as asking a question."
      ctaDescription="Send a general enquiry to explore how individual wellness support can fit your goals."
    >
      {/* Possible Focus Areas & Clear Service Description */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Possible Focus Areas"
                title="Grounded reflection tailored to everyday life"
                description="Support adapts thoughtfully to you—focusing on realistic steps that fit your real schedule."
              />

              <ul className="mt-8 space-y-3">
                {focusAreas.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[16px] border border-line bg-ivory px-5 py-4 text-[0.95rem] leading-[1.6] text-ink/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[22px] border border-line bg-mist/50 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Clear Service Focus
                </p>
                <h2 className="mt-3 font-display text-[1.6rem] leading-snug text-ink sm:text-[1.85rem]">
                  Knowing exactly what type of session you are choosing
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-[1.7] text-muted-ink">
                  Before a session begins, we confirm whether it focuses on
                  counselling, structured coaching, psychoeducation or wellness
                  education so you always step in with clarity and confidence.
                </p>

                <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                  {distinctions.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[14px] border border-line bg-paper p-4"
                    >
                      <h3 className="text-sm font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </ServicePageLayout>
  );
}
