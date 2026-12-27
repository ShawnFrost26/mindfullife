import { Container } from "@/components/container";
import { Notice } from "@/components/notice";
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
  "Ongoing workload pressure and competing responsibilities.",
  "Difficulty disconnecting from work.",
  "Emotional exhaustion and reduced recovery time.",
  "Work-life integration and boundaries.",
  "Communication and support-seeking at work.",
  "Personal routines that support rest and resilience.",
];

export default function WorkplaceWellbeingPage() {
  return (
    <ServicePageLayout
      slug="workplace-wellbeing"
      breadcrumbLabel="Professional Stress & Burnout"
      categoryLabel="Workplace Stress & Resilience Support"
      heroTitle="Work matters. So does the life and energy you bring beyond it."
      heroDescription="Work pressure can affect rest, relationships, mood and everyday well-being. Explore supportive sessions and educational approaches for responding to stress, recognising strain and building healthier patterns."
      visualCaption="Placeholder visual — approved natural-light photography to be added."
      situations={[
        "Carrying work thoughts into evenings, weekends or rest time.",
        "Feeling steadily drained despite trying to push through busy deadlines.",
        "Struggling to set sustainable boundaries across teams, time zones or family roles.",
        "Navigating leadership responsibility, change or competing priorities.",
        "Wanting realistic transition rituals and recovery habits that fit real schedules.",
        "Exploring private, respectful support outside your workplace.",
      ]}
      covers={[
        "Reflecting on workplace stressors and competing demands in a private, respectful context.",
        "Practical coping strategies, boundary-setting and sustainable recovery habits.",
        "Communication approaches for workload conversations and support-seeking.",
        "Educational well-being guidance as programmes and workshops become available.",
      ]}
      limitations={[
        "A clinical diagnosis of burnout or mental health conditions from a web page, questionnaire or enquiry form.",
        "A replacement for medical or mental health assessment when distress is persistent or severe.",
        "Occupational health clearance, employment documentation or workplace legal advice.",
        "Emergency or crisis care.",
      ]}
      referralBody={
        <p>
          When distress is persistent, severe, affects day-to-day functioning or
          includes physical or mental health symptoms, an individual medical or
          mental health assessment may be appropriate. A workplace well-being
          session does not replace clinical care.
        </p>
      }
      faqs={[
        {
          question: "Can I seek support privately without involving my employer?",
          answer:
            "Yes. General enquiries are intended for individuals seeking support privately. Please do not include your employer's name or sensitive workplace details in the website enquiry form.",
        },
        {
          question: "Does this website diagnose burnout?",
          answer:
            "No. Burnout cannot be diagnosed from an article, questionnaire or enquiry form. If symptoms feel persistent or affect daily functioning, a medical or mental health assessment may be appropriate.",
        },
        {
          question: "Are group or organisational well-being programmes available now?",
          answer:
            "Educational articles, webinars and group wellness programmes are planned as offerings develop. You may send a general enquiry to ask about current availability.",
        },
        {
          question: "What kind of support will a session be?",
          answer:
            "Depending on your goals and agreed scope, support may be structured coaching, psychoeducation, wellness education or counselling. This is clarified before sessions begin.",
        },
      ]}
      ctaTitle="Take a considered next step towards healthier work patterns."
      ctaDescription="Send a general enquiry to explore whether workplace stress and resilience support may be suitable. Do not include employer names or sensitive health details."
    >
      {/* Common Areas & Understanding Burnout */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Common Areas to Explore"
                title="Practical patterns for recovery and resilience"
                description="Depending on the agreed service, sessions may include reflection on stressors, practical coping strategies, boundary-setting, recovery habits, communication and realistic next steps—always respecting your workplace context and privacy."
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
                  Using the concept carefully
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-[1.7] text-muted-ink">
                  Burnout is a work-related phenomenon described in the World
                  Health Organization&apos;s ICD-11 as resulting from chronic
                  workplace stress that has not been successfully managed. It
                  should be understood thoughtfully and never used to
                  self-diagnose from a questionnaire, article or enquiry form.
                </p>
              </div>

              <Notice variant="draft" title="Editorial review note">
                <p className="text-xs leading-relaxed">
                  Clinical reviewer: please confirm the exact WHO ICD-11 burnout
                  wording and current reference before public launch
                  (per <code className="rounded bg-paper px-1 py-0.5">docs/11-page-workplace-wellbeing.md</code>).
                </p>
              </Notice>
            </div>
          </div>
        </Container>
      </section>
    </ServicePageLayout>
  );
}
