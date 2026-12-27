import { Container } from "@/components/container";
import { ProcessSteps } from "@/components/process-steps";
import { SectionHeading } from "@/components/section-heading";
import { ServicePageLayout } from "@/components/service-page-layout";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Couples & Parenting Support | Mindful Life with Dr Sumona",
  description:
    "Explore pre-marital and post-marital counselling, relationship communication, conflict navigation and positive parenting guidance.",
  path: "/support/couples-parenting",
});

const preMaritalTopics = [
  "Understanding each other's expectations and priorities.",
  "Communicating needs with respect.",
  "Discussing family roles and boundaries.",
  "Exploring ways to approach disagreements.",
  "Preparing for changes and shared responsibilities.",
];

const sessionSteps = [
  { title: "Understand the concern and what each person hopes to gain." },
  { title: "Clarify whether the service is counselling, coaching or psychoeducation." },
  { title: "Agree on a suitable focus and realistic expectations." },
  { title: "Review practical ideas and possible next steps." },
  { title: "Coordinate complementary local support whenever helpful." },
];

export default function CouplesParentingPage() {
  return (
    <ServicePageLayout
      slug="couples-parenting"
      breadcrumbLabel="Couples & Parenting"
      categoryLabel="Counselling, Guidance & Psychoeducation"
      heroTitle="Make room for better conversations and stronger family connections."
      heroDescription="Relationships and parenting can bring deep meaning—and real opportunities for growth. Explore thoughtful support for communication, shared expectations, family changes and emotionally supportive parenting."
      situations={[
        "Preparing for marriage and wanting an open space to discuss future expectations.",
        "Building healthier listening and repair habits after marriage or moving in together.",
        "Balancing extended-family expectations, roles and personal boundaries.",
        "Adjusting to major life transitions such as relocation, career shifts or new parenthood.",
        "Wanting calm, age-appropriate ways to respond to everyday parenting moments.",
        "Looking for practical ways to listen more clearly during meaningful conversations.",
      ]}
      covers={[
        "Structured pre-marital conversations covering values, roles, finances, boundaries and conflict approaches.",
        "Post-marital support exploring communication patterns, listening, emotional needs and shared problem-solving.",
        "Positive parenting guidance focusing on connection, routines, boundaries and age-appropriate expectations.",
        "Clear explanation of whether a session is counselling, coaching or psychoeducation before it begins.",
      ]}
      limitations={[
        "Sessions focus on open dialogue, mutual understanding and practical communication habits.",
        "Best suited to safe, collaborative conversations where both partners feel comfortable participating.",
        "Designed to support thoughtful reflection and realistic next steps tailored to each family.",
        "Complements local legal, specialist or individual in-person services whenever broader support adds value.",
      ]}
      boundaryNote={
        <p>
          The exact scope and nature of relationship or parenting support
          (counselling, structured guidance or psychoeducation) is agreed before
          sessions begin, tailored warmly to your circumstances.
        </p>
      }
      referralBody={
        <p>
          Where individual personal safety, in-person clinical evaluation, or
          specialised family support would serve you better, we encourage
          prioritising safety and partnering with an appropriately qualified
          local professional.
        </p>
      }
      faqs={[
        {
          question: "Can both partners participate in online sessions?",
          answer:
            "Yes, participation is discussed warmly before any session is arranged so both partners feel heard, safe and comfortable speaking openly.",
        },
        {
          question: "What do pre-marital sessions help us explore?",
          answer:
            "Pre-marital conversations offer a structured, welcoming space to explore expectations, communication styles, family boundaries and future plans together.",
        },
        {
          question: "What should we share in the enquiry form?",
          answer:
            "A brief note with your preferred contact details and broad area of interest is all you need to begin.",
        },
        {
          question: "How is the session format decided?",
          answer:
            "Depending on your goals and agreed scope, a session may be counselling, structured coaching or psychoeducation. We clarify this clearly before you begin.",
        },
      ]}
      ctaTitle="Start with a conversation about what matters to you."
      ctaDescription="Send a general enquiry to explore how this support can fit your goals."
    >
      {/* Pre-marital & Post-marital Sections */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Pre-Marital Guidance"
                title="Prepare for marriage with openness and shared understanding."
                description="Marriage brings together individual hopes, family backgrounds, expectations and everyday decisions. Pre-marital sessions provide a structured space for couples to discuss communication, values, roles, boundaries, family expectations, finances, conflict approaches and future plans."
              />

              <div className="mt-7 rounded-[20px] border border-line bg-ivory p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-primary">
                  Possible focus areas
                </h3>
                <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed text-ink/90">
                  {preMaritalTopics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-line/80 pt-4 text-xs leading-relaxed text-muted-ink">
                  Designed to build mutual clarity, empathy and thoughtful
                  preparation as you step into married life.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="rounded-[22px] border border-line bg-mist/45 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Post-Marital Support
                </p>
                <h2 className="mt-3 font-display text-[1.65rem] leading-[1.2] text-ink sm:text-[1.95rem]">
                  Find ways to understand each other through change and growth.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.7] text-muted-ink">
                  Couples seek support when they want fresh perspective on
                  communication, recurring tension, evolving expectations or
                  life transitions. Sessions focus on listening, emotional
                  needs, shared problem-solving and constructive next steps.
                </p>
                <p className="mt-4 text-sm leading-[1.65] text-muted-ink">
                  Joint sessions work best in a respectful, safe setting where
                  both partners feel comfortable participating freely.
                </p>
              </div>

              <div className="rounded-[22px] border border-line bg-paper p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Positive Parenting &amp; Family Well-being
                </p>
                <h2 className="mt-3 font-display text-[1.65rem] leading-[1.2] text-ink sm:text-[1.95rem]">
                  Parenting with connection, warmth and understanding.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.7] text-muted-ink">
                  Parenting guidance helps adults reflect on everyday
                  interactions, age-appropriate expectations, emotional support,
                  routines, boundaries and communication—centred on practical,
                  compassionate approaches.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* What a session may look like */}
      <section className="border-t border-line/80 bg-ivory py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Session Flow"
            title="What a session may look like"
            description="Every journey is shaped around your goals and comfort."
          />
          <ProcessSteps steps={sessionSteps} columns={5} className="mt-9" />
        </Container>
      </section>
    </ServicePageLayout>
  );
}
