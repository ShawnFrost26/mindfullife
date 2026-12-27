import Link from "next/link";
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
  "Responding to changes in routine and behaviour.",
  "Sharing care responsibilities within a family.",
  "Recognising caregiver fatigue and seeking support.",
  "Planning questions for the person's treating healthcare team.",
];

export default function CaregiversFamilyPage() {
  return (
    <ServicePageLayout
      slug="caregivers-family"
      breadcrumbLabel="Caregivers & Family Support"
      categoryLabel="Caregiver Education & Emotional Support"
      heroTitle="Care for someone you love—and make space for your own well-being too."
      heroDescription="Caring for a family member can involve love, uncertainty, responsibility and exhaustion, sometimes all at once. This space is designed to support caregivers with accessible education, emotional support and practical coping ideas."
      visualCaption="Placeholder visual — approved natural-light photography to be added."
      situations={[
        "Supporting a person living with dementia and wanting calmer, dignity-preserving ways to communicate.",
        "Balancing caregiving responsibilities alongside work, parenting or household commitments.",
        "Feeling exhausted, frustrated or guilty about needing rest and support yourself.",
        "Trying to involve siblings or relatives more fairly in shared family caregiving.",
        "Supporting a loved one experiencing significant emotional distress and feeling unsure how to help.",
        "Preparing practical questions ahead of appointments with a treating healthcare team.",
      ]}
      covers={[
        "General dementia caregiver education grounded in everyday language and dignity.",
        "Practical ideas for communication, routines, sharing care responsibilities and recognising caregiver fatigue.",
        "Emotional support and coping strategies for family members supporting someone in distress.",
        "Guidance on boundaries and recognising when clinical assessment or urgent care is needed.",
      ]}
      limitations={[
        "Individual dementia diagnosis or medical evaluation of a loved one.",
        "Medication instructions, dosage guidance or personalised treatment plans.",
        "Crisis intervention or emergency response during acute deterioration.",
        "One-size-fits-all behavioural prescriptions for complex care needs.",
      ]}
      referralBody={
        <p>
          For ongoing medical management, cognitive assessment, medication review
          or community care planning, work closely with the person&apos;s
          treating physician, neurologist, psychiatrist or local geriatric /
          dementia support service.
        </p>
      }
      safetyNotice={{
        variant: "urgent",
        title: "When prompt medical assessment is needed",
        body: (
          <p>
            Sudden confusion, immediate safety concerns, risk of harm, severe
            deterioration or other urgent symptoms require prompt medical
            assessment. Online educational support is not an emergency response.
            In India, call{" "}
            <a href="tel:112" className="font-semibold underline underline-offset-4">
              112
            </a>{" "}
            for immediate emergencies,{" "}
            <a href="tel:14416" className="font-semibold underline underline-offset-4">
              14416
            </a>{" "}
            for Tele-MANAS mental health support, or visit the{" "}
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
          question: "Is it wrong to feel tired or overwhelmed as a caregiver?",
          answer:
            "Feeling tired, frustrated or overwhelmed does not mean you do not care. Caregiving is demanding, and seeking information and support can be an important part of sustaining care over time.",
        },
        {
          question: "Can sessions provide medication advice for dementia?",
          answer:
            "No. General website content and caregiver education sessions do not provide individual dementia diagnosis, medication instructions or crisis care. Always consult the person's treating healthcare team for medical decisions.",
        },
        {
          question: "Can multiple family members explore shared care planning?",
          answer:
            "Family communication and sharing responsibilities are important topics. Suitability and who should attend a session are discussed before anything is arranged.",
        },
        {
          question: "Where should we turn if a situation suddenly feels urgent?",
          answer:
            "Contact local emergency services (112 in India) or attend the nearest emergency department immediately. Do not wait for a website reply or an online session.",
        },
      ]}
      ctaTitle="You deserve support as well."
      ctaDescription="Make a general enquiry to explore whether a caregiver support or education session may be suitable."
    >
      {/* Dementia Caregiver Education & Family Distress */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Dementia Caregiver Education"
                title="Everyday understanding that preserves dignity"
                description="Dementia can affect memory, communication, behaviour and everyday activities. Family members may need support in understanding changes, responding with patience, sharing responsibilities and planning for their own well-being. Educational sessions may explore general caregiving principles and ways to seek appropriate clinical or community support."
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
                  Support for families experiencing emotional distress
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-[1.7] text-muted-ink">
                  When a loved one is struggling emotionally, family members may
                  feel unsure how to help. Support may focus on listening,
                  understanding boundaries, strengthening communication and
                  recognising when professional assessment or urgent help is
                  needed.
                </p>
              </div>

              <div className="rounded-[22px] border border-mauve/45 bg-[#F9F2F6] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E3B56]">
                  A Note for Caregivers
                </p>
                <p className="mt-2.5 font-display text-[1.35rem] leading-[1.35] text-ink">
                  &ldquo;Feeling tired, frustrated or overwhelmed does not mean
                  you do not care.&rdquo;
                </p>
                <p className="mt-2.5 text-sm leading-[1.65] text-muted-ink">
                  Caregiving is demanding, and seeking support can be part of
                  sustaining care over time.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </ServicePageLayout>
  );
}
