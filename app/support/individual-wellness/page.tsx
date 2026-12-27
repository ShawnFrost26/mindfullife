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
  "Managing transitions and competing responsibilities.",
  "Identifying when specialist care or medical assessment may be needed.",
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
    text: "A defined professional service whose exact scope and suitability are confirmed prior to beginning.",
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
      heroTitle="Make space to understand yourself and the pressures you carry."
      heroDescription="Individual wellness sessions may offer a space to reflect on everyday stressors, explore coping skills and consider routines that support emotional well-being."
      visualCaption="Placeholder visual — approved natural-light photography to be added."
      situations={[
        "Juggling several life roles and wanting quiet space to pause and reflect.",
        "Looking to build healthier everyday habits around rest, routines and energy.",
        "Navigating personal transitions, changing priorities or quiet overwhelm.",
        "Practising clearer communication and personal boundaries with people around you.",
        "Wanting grounded coping skills without pressure to fit into a label.",
        "Unsure whether wellness support or a specialist clinical review is the better fit.",
      ]}
      covers={[
        "One-to-one space focused on emotional awareness, self-reflection and everyday coping skills.",
        "Exploring realistic routines and healthy lifestyle integration that fit daily life.",
        "Communication, personal boundaries and managing transitions.",
        "Clarifying whether specialist care or medical assessment may be more suitable.",
      ]}
      limitations={[
        "An interchangeable label for counselling, coaching, psychoeducation, wellness education or medical consultation.",
        "A substitute for clinical treatment when symptoms are persistent, severe or affecting daily functioning.",
        "A guaranteed transformation or fixed outcome.",
        "Emergency or crisis support.",
      ]}
      referralBody={
        <p>
          If your concerns require diagnostic evaluation, medication review,
          intensive therapy or urgent risk assessment, an in-person medical or
          mental health specialist may be recommended. Suitability is reviewed
          thoughtfully before and during support.
        </p>
      }
      faqs={[
        {
          question: "How is individual wellness different from therapy or medical care?",
          answer:
            "Wellness education, structured coaching, psychoeducation, counselling and medical consultation are distinct categories—not interchangeable terms. Before any session begins, the exact scope of what is being offered will be explained clearly.",
        },
        {
          question: "Do I need a specific diagnosis to enquire?",
          answer:
            "No. Many people simply want a calm space to reflect on everyday stress, boundaries or transitions. You only need to share the broad area of interest when enquiring.",
        },
        {
          question: "Are fees and session lengths listed on the website?",
          answer:
            "Fees, duration, cancellation arrangements and platform details are pending confirmation and will be explained clearly before any session is arranged.",
        },
        {
          question: "What if online sessions are not the right fit for me?",
          answer:
            "If an in-person assessment, another professional or a different service appears more appropriate, you will be guided towards suitable referral pathways rather than continuing an unsuitable online format.",
        },
      ]}
      ctaTitle="A first step can be as simple as asking a question."
      ctaDescription="Send a general enquiry to learn what individual wellness support may include and whether it fits your current needs."
    >
      {/* Possible Focus Areas & Clear Service Description */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Possible Focus Areas"
                title="Grounded reflection tailored to everyday life"
                description="Support adapts to the person in front of us—focusing on realistic steps rather than rigid perfection."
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
                  Clear Service Description
                </p>
                <h2 className="mt-3 font-display text-[1.6rem] leading-snug text-ink sm:text-[1.85rem]">
                  Knowing exactly what type of session you are choosing
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-[1.7] text-muted-ink">
                  Before a session begins, the service should be described as
                  counselling, structured coaching, psychoeducation or wellness
                  education, as appropriate. These terms must not be used
                  interchangeably. The precise scope and delivery model for each
                  offering is subject to client confirmation prior to launch.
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
