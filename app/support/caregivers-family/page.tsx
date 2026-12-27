import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ServicePageLayout } from "@/components/service-page-layout";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Caregiver & Family Support | Mindful Life with Dr Sumona",
  description:
    "Explore dementia caregiver education, emotional support and practical coping guidance for families supporting loved ones.",
  path: "/support/caregivers-family",
});

const dementiaTopics = [
  "Understanding dementia in everyday language.",
  "Communication approaches that preserve dignity.",
  "Responding calmly to changes in routine and behaviour.",
  "Sharing care responsibilities within a family.",
  "Recognising caregiver fatigue and replenishing energy.",
  "Planning thoughtful questions for the treating healthcare team.",
];

export default function CaregiversFamilyPage() {
  return (
    <ServicePageLayout
      slug="caregivers-family"
      breadcrumbLabel="Caregivers & Family Support"
      categoryLabel="Caregiver Education & Emotional Support"
      heroTitle="Care for someone you love—and make space for your own well-being too."
      heroDescription="Caring for a family member brings deep love and meaningful responsibility. This space supports caregivers with accessible education, steady emotional support and practical coping ideas."
      situations={[
        "Supporting a person living with dementia with calmer, dignity-preserving communication.",
        "Balancing caregiving responsibilities alongside work, parenting or household life.",
        "Making space for rest, reflection and support as part of caring sustainably.",
        "Inviting siblings or relatives into shared, balanced family caregiving.",
        "Standing beside a loved one navigating emotional challenges with clarity and care.",
        "Preparing practical questions ahead of appointments with a treating healthcare team.",
      ]}
      covers={[
        "General dementia caregiver education grounded in everyday language and dignity.",
        "Practical ideas for communication, routines, sharing care responsibilities and recognising fatigue.",
        "Emotional support and coping strategies for family members supporting loved ones.",
        "Guidance on healthy boundaries and partnering closely with local medical teams.",
      ]}
      limitations={[
        "Focused on accessible caregiver education, dignity-preserving communication and emotional resilience.",
        "Designed to complement ongoing care from the loved one's treating physician, neurologist or geriatric team.",
        "Adapts flexibly to each family's culture, schedule and shared caregiving context.",
        "Encourages timely in-person medical review whenever sudden health or memory changes appear.",
      ]}
      referralBody={
        <p>
          For ongoing medical management, cognitive assessment, medication
          guidance or local community care planning, partnering with the
          person&apos;s treating physician, neurologist, psychiatrist or local
          geriatric support service provides the best continuity of care.
        </p>
      }
      faqs={[
        {
          question: "How can caregivers care for themselves too?",
          answer:
            "Caregiving takes genuine energy. Seeking rest, sharing responsibilities and speaking with someone supportive are meaningful parts of sustaining care over time.",
        },
        {
          question: "How do caregiver education sessions work alongside medical care?",
          answer:
            "Sessions focus on everyday communication, routines and caregiver resilience—helping you prepare informed questions for the person's treating healthcare team.",
        },
        {
          question: "Can multiple family members explore shared care planning?",
          answer:
            "Yes. Family communication and sharing responsibilities thoughtfully are key themes, and session participants are agreed together ahead of time.",
        },
        {
          question: "What supports us best when health changes feel sudden?",
          answer:
            "Prompt in-person assessment with the loved one's treating clinician or nearest healthcare facility ensures timely medical attention.",
        },
      ]}
      ctaTitle="You deserve support as well."
      ctaDescription="Make a general enquiry to explore how caregiver education and support can fit your family."
    >
      {/* Dementia Caregiver Education & Family Distress */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Dementia Caregiver Education"
                title="Everyday understanding that preserves dignity"
                description="Dementia can influence memory, communication and daily routines. Educational sessions help families understand changes with patience, share responsibilities fairly, plan for their own well-being and collaborate effectively with clinical and community care teams."
              />

              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {dementiaTopics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-start gap-3 rounded-[16px] border border-line bg-ivory p-4 text-[0.93rem] leading-[1.6] text-ink/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-[22px] border border-line bg-mist/50 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Family Emotional Support
                </p>
                <h2 className="mt-3 font-display text-[1.5rem] leading-snug text-ink">
                  Steadiness for families supporting a loved one
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-[1.7] text-muted-ink">
                  When a loved one is navigating emotional challenges, families
                  benefit from calm guidance on listening, healthy boundaries,
                  clear communication and knowing which local support services
                  can help alongside family care.
                </p>
              </div>

              <div className="rounded-[22px] border border-mauve/45 bg-[#F9F2F6] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E3B56]">
                  A Note for Caregivers
                </p>
                <p className="mt-2.5 font-display text-[1.35rem] leading-[1.35] text-ink">
                  &ldquo;Seeking rest and support is a meaningful way to care
                  sustainably.&rdquo;
                </p>
                <p className="mt-2.5 text-sm leading-[1.65] text-muted-ink">
                  Your steadiness matters just as much as the care you give to
                  the people you love.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </ServicePageLayout>
  );
}
