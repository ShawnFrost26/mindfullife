import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ServicePageLayout } from "@/components/service-page-layout";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Workplace Stress & Burnout Support | Mindful Life",
  description:
    "Explore practical support for workplace stress, emotional exhaustion, recovery, resilience and healthier work-life integration.",
  path: "/support/workplace-wellbeing",
});

const exploreAreas = [
  "Managing ongoing workload pressure and competing priorities.",
  "Transition habits that make disconnecting easier.",
  "Restoring energy and protecting recovery time.",
  "Work-life integration and sustainable boundaries.",
  "Clear communication and support-seeking at work.",
  "Personal routines that nurture calm and resilience.",
];

export default function WorkplaceWellbeingPage() {
  return (
    <ServicePageLayout
      slug="workplace-wellbeing"
      breadcrumbLabel="Professional Stress & Burnout"
      categoryLabel="Workplace Stress & Resilience Support"
      heroTitle="Work matters. So does the life and energy you bring beyond it."
      heroDescription="Explore practical, respectful sessions and educational approaches for responding to work pressure, protecting recovery time and building healthier patterns across work and life."
      situations={[
        "Wanting clearer boundaries so evenings and weekends feel genuinely restorative.",
        "Looking for steady energy and sustainable pacing across busy seasons.",
        "Balancing leadership responsibilities, teams, time zones or family life.",
        "Navigating career transitions, new roles or shifting priorities.",
        "Building realistic transition rituals that fit everyday schedules.",
        "Seeking private, thoughtful support alongside your professional life.",
      ]}
      covers={[
        "Reflecting on workplace stressors and competing demands in a private, supportive space.",
        "Practical coping strategies, boundary-setting and sustainable recovery habits.",
        "Communication approaches for workload conversations and support-seeking.",
        "Educational well-being guidance as programmes and workshops grow.",
      ]}
      limitations={[
        "Focused on practical stress-management skills, healthy boundaries and sustainable recovery habits.",
        "Designed to respect your workplace privacy and personal goals.",
        "Works alongside individual medical or mental health assessment whenever deeper clinical support adds value.",
        "Adaptable to individual professionals and evolving group well-being programmes.",
      ]}
      referralBody={
        <p>
          Whenever ongoing strain significantly affects day-to-day functioning
          or overall health, partnering with a qualified local medical or mental
          health professional provides comprehensive clinical support alongside
          workplace well-being practices.
        </p>
      }
      faqs={[
        {
          question: "Can I seek support privately?",
          answer:
            "Yes. Enquiries are designed for individuals seeking private, respectful support. Sharing only your contact preference and broad area of interest is all you need.",
        },
        {
          question: "How do sessions approach burnout prevention?",
          answer:
            "Conversations look thoughtfully at workload pressures, recovery routines, communication and sustainable boundaries tailored to your everyday work context.",
        },
        {
          question: "Are group or organisational well-being programmes available?",
          answer:
            "Educational workshops and group wellness programmes are planned as offerings develop. Feel free to send a general enquiry to stay informed.",
        },
        {
          question: "What kind of support will a session be?",
          answer:
            "Depending on your goals and agreed scope, support may be structured coaching, psychoeducation, wellness education or counselling—clarified warmly before beginning.",
        },
      ]}
      ctaTitle="Take a considered next step towards healthier work patterns."
      ctaDescription="Send a general enquiry to explore how workplace stress and resilience support can help you."
    >
      {/* Common Areas & Understanding Burnout */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Common Areas to Explore"
                title="Practical patterns for recovery and resilience"
                description="Sessions include reflection on everyday demands, practical coping strategies, boundary-setting, recovery habits and communication—always respecting your workplace context and privacy."
              />

              <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {exploreAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-3 rounded-[16px] border border-line bg-ivory p-4 text-[0.93rem] leading-[1.6] text-ink/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-[22px] border border-line bg-mist/50 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Understanding Burnout
                </p>
                <h2 className="mt-3 font-display text-[1.5rem] leading-snug text-ink">
                  Supporting sustainable energy
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-[1.7] text-muted-ink">
                  Chronic, unmanaged workplace stress can gradually affect rest,
                  focus and personal well-being. Understanding how work demands
                  and recovery interact empowers you to take practical,
                  sustainable steps—and seek clinical support whenever it adds
                  value.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </ServicePageLayout>
  );
}
