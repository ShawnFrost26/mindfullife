import Link from "next/link";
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
  { title: "Identify whether referral or in-person support is more appropriate." },
];

export default function CouplesParentingPage() {
  return (
    <ServicePageLayout
      slug="couples-parenting"
      breadcrumbLabel="Couples & Parenting"
      categoryLabel="Counselling, Guidance & Psychoeducation"
      heroTitle="Make room for better conversations and stronger family connections."
      heroDescription="Relationships and parenting can bring deep meaning—and real challenges. Explore thoughtful support for communication, shared expectations, family changes and emotionally supportive parenting."
      visualCaption="Placeholder visual — approved natural-light photography to be added."
      situations={[
        "Preparing for marriage and wanting an open space to discuss future expectations.",
        "Navigating repeated misunderstandings or tension after marriage or moving in together.",
        "Balancing extended-family expectations, roles and personal boundaries.",
        "Adjusting to major life transitions such as relocation, career shifts or new parenthood.",
        "Wanting calm, age-appropriate ways to respond to everyday parenting challenges.",
        "Looking for practical ways to listen more clearly during difficult conversations.",
      ]}
      covers={[
        "Structured pre-marital conversations covering values, roles, finances, boundaries and conflict approaches.",
        "Post-marital support exploring communication patterns, listening, emotional needs and shared problem-solving.",
        "Positive parenting guidance focusing on connection, routines, boundaries and age-appropriate expectations.",
        "Clear explanation of whether a session is counselling, coaching or psychoeducation before it begins.",
      ]}
      limitations={[
        "A tool to predict compatibility or guarantee marriage success.",
        "A promise of reconciliation or a particular relationship outcome.",
        "Appropriate for joint sessions where there is abuse, coercion, intimidation or an immediate safety risk.",
        "A replacement for emergency protection, legal advice or specialist safety services.",
      ]}
      boundaryNote={
        <p>
          Note: The exact scope and nature of relationship or parenting support
          (counselling, structured guidance or psychoeducation) is agreed before
          sessions begin, and suitability is considered for each situation.
        </p>
      }
      referralBody={
        <p>
          If a relationship involves persistent distress beyond the scope of
          online guidance, individual clinical concerns, or questions requiring
          in-person evaluation, a referral to an appropriately qualified local
          mental health professional, family service or medical specialist may
          be recommended.
        </p>
      }
      safetyNotice={{
        variant: "urgent",
        title: "Important safety note",
        body: (
          <p>
            Where there is violence, coercion, abuse, fear for personal safety
            or risk of harm, joint relationship sessions may not be suitable.
            Prioritise individual safety and seek appropriate local specialist
            or emergency support. In India, call{" "}
            <a href="tel:112" className="font-semibold underline underline-offset-4">
              112
            </a>{" "}
            for immediate emergencies or visit the{" "}
            <Link
              href="/emergency-support"
              className="font-semibold underline underline-offset-4"
            >
              Emergency Support
            </Link>{" "}
            page.
          </p>
        ),
      }}
      faqs={[
        {
          question: "Can both partners participate in online sessions?",
          answer:
            "Participation and suitability are discussed before any session is arranged. Joint sessions may be considered only where both partners feel safe and able to speak openly.",
        },
        {
          question: "Do pre-marital sessions tell us if we are compatible?",
          answer:
            "No. Pre-marital conversations provide a structured space to explore expectations, communication, family boundaries and future plans. They do not predict compatibility or guarantee an outcome.",
        },
        {
          question: "Do we need to describe our conflict in the enquiry form?",
          answer:
            "No. Please share only your contact preference and the broad area of support. You do not need to include relationship-conflict narratives in the public website form.",
        },
        {
          question: "Are sessions always labelled counselling?",
          answer:
            "No. Depending on your needs and agreed scope, a session may be counselling, structured coaching or psychoeducation. This is clarified clearly before you begin.",
        },
      ]}
      ctaTitle="Start with a conversation about what matters to you."
      ctaDescription="Send a general enquiry to learn whether this support may be suitable. You do not need to share sensitive details in the form."
    >
      {/* Pre-marital & Post-marital Sections */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Pre-Marital Guidance"
                title="Prepare for marriage with openness and shared understanding."
                description="Marriage brings together individual hopes, family backgrounds, expectations and everyday decisions. Pre-marital sessions can provide a structured space for couples to discuss communication, values, roles, boundaries, family expectations, finances, conflict approaches and future plans."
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
                  These conversations do not predict compatibility or guarantee a
                  particular relationship outcome.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="rounded-[22px] border border-line bg-mist/45 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Post-Marital Support
                </p>
                <h2 className="mt-3 font-display text-[1.65rem] leading-[1.2] text-ink sm:text-[1.95rem]">
                  Find ways to understand each other through change and challenge.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.7] text-muted-ink">
                  Couples may seek support when conversations become difficult,
                  conflict repeats, expectations differ or life changes place
                  pressure on the relationship. Sessions may focus on
                  communication patterns, listening, emotional needs, shared
                  problem-solving and practical next steps.
                </p>
                <p className="mt-4 text-sm leading-[1.65] text-muted-ink">
                  This service is not a promise of reconciliation and may not be
                  appropriate where there is abuse, coercion, intimidation or an
                  immediate safety risk. Safety and referral needs must be
                  considered first.
                </p>
              </div>

              <div className="rounded-[22px] border border-line bg-paper p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Positive Parenting & Family Well-being
                </p>
                <h2 className="mt-3 font-display text-[1.65rem] leading-[1.2] text-ink sm:text-[1.95rem]">
                  Parenting with connection, safety and understanding.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-[1.7] text-muted-ink">
                  Parenting guidance can help adults reflect on everyday
                  interactions, age-appropriate expectations, emotional support,
                  routines, boundaries and communication. The focus is on
                  practical, respectful approaches—not blame or perfection.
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
            description="The actual process may vary according to the service and suitability assessment."
          />
          <ProcessSteps steps={sessionSteps} columns={5} className="mt-9" />
        </Container>
      </section>
    </ServicePageLayout>
  );
}
