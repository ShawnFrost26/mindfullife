import { Heart, ShieldCheck } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ServicePageLayout } from "@/components/service-page-layout";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Child Development & Parent Support | Mindful Life",
  description:
    "Parent guidance and psychoeducation for families navigating ADHD, autism, developmental differences, behavioural and emotional concerns.",
  path: "/support/child-development",
});

const parentSupportAreas = [
  "Understanding general information about ADHD, autism and developmental differences.",
  "Reflecting on behaviour in the context of a child's age, environment and needs.",
  "Building supportive routines and communication at home.",
  "Navigating school conversations and family expectations.",
  "Caring for parental steadiness and confidence.",
  "Planning thoughtful developmental, educational or medical consultations.",
];

const referralProfessionals = [
  "Paediatrician",
  "Developmental paediatrician",
  "Child and adolescent mental health professional",
  "Clinical psychologist",
  "Speech-language therapist",
  "Occupational therapist",
  "Special educator",
];

const inclusiveCommitments = [
  "Describe children in respectful, strengths-based language.",
  "Celebrate neurodiversity and every child's individual pace.",
  "Partner with parents using compassion, curiosity and encouragement.",
  "Protect every child's privacy and dignity across the platform.",
];

export default function ChildDevelopmentPage() {
  return (
    <ServicePageLayout
      slug="child-development"
      breadcrumbLabel="Child Development & Parent Support"
      categoryLabel="Parent Psychoeducation & Structured Guidance"
      heroTitle="Understanding your child's needs starts with listening and learning."
      heroDescription="When a child is navigating new challenges, parents deserve steady, respectful support. Parent guidance offers a calm space to understand questions, build everyday strategies and choose thoughtful next steps."
      situations={[
        "Exploring helpful context around attention, activity or sensory needs.",
        "Building calmer routines around homework, transitions, sleep or family mealtimes.",
        "Preparing constructive questions before a school meeting or specialist consultation.",
        "Creating shared understanding among parents and extended family members.",
        "Supporting your own steadiness while caring thoughtfully for your child.",
        "Discovering which local specialist perspectives could support your family best.",
      ]}
      covers={[
        "Parent psychoeducation explaining general concepts around ADHD, autism and developmental differences.",
        "Structured guidance for everyday home routines, communication and supportive responses.",
        "Support with school conversations, shared family understanding and parental well-being.",
        "Planning constructive next steps and connecting with complementary specialist care.",
      ]}
      limitations={[
        "Focused on empowering parents and caregivers with clear education and everyday strategies.",
        "Works best alongside formal individual assessments from qualified local specialists when diagnostic insight is helpful.",
        "Encourages personalised, strengths-based family routines tailored to each child's unique pace.",
        "Keeps all enquiries parent-led and privacy-respecting from the very first conversation.",
      ]}
      boundaryNote={
        <p>
          A brief note about the broad topic and how to reach you is all we need
          to start your enquiry.
        </p>
      }
      referralTitle="Partnering with qualified specialists"
      referralBody={
        <>
          <p>
            Every child benefits from the right mix of support. Depending on
            your child&apos;s strengths and needs, collaborating with local
            specialists can add valuable perspective:
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {referralProfessionals.map((role) => (
              <li
                key={role}
                className="rounded-full border border-line bg-mist/60 px-3 py-1 text-xs font-medium text-ink"
              >
                {role}
              </li>
            ))}
          </ul>
        </>
      }
      faqs={[
        {
          question: "How does online parent guidance work alongside specialist assessments?",
          answer:
            "Parent psychoeducation and guidance help you understand everyday patterns and prepare thoughtful questions, complementing formal individual assessments by qualified local specialists.",
        },
        {
          question: "How are children spoken about in sessions?",
          answer:
            "Every conversation centres on understanding behaviour in context using warm, respectful, strengths-based language.",
        },
        {
          question: "What should I include in the enquiry form?",
          answer:
            "Simply share your preferred contact method and the broad area of support—Child Development & Parent Support.",
        },
        {
          question: "Who participates in parent support sessions?",
          answer:
            "These offerings are designed for parents and caregivers. Participation and consent arrangements are always discussed clearly before beginning.",
        },
      ]}
      ctaTitle="You do not need every answer before reaching out."
      ctaDescription="Share the broad area you would like to explore and we will take it one thoughtful step at a time."
    >
      {/* Areas of Parent Support & Inclusive Language */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Areas of Parent Support"
                title="Calm, strengths-based guidance for families"
                description="Sessions offer parent psychoeducation, structured guidance and practical everyday strategies—helping caregivers think clearly about what supports their child best."
              />

              <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {parentSupportAreas.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[16px] border border-line bg-ivory p-4 text-[0.93rem] leading-[1.6] text-ink/90"
                  >
                    <Heart
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-primary"
                      strokeWidth={1.75}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[22px] border border-line bg-mist/55 p-6 sm:p-8">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[12px] bg-paper text-primary">
                  <ShieldCheck aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h2 className="font-display text-[1.55rem] leading-snug text-ink">
                  Our commitment to respectful, inclusive language
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-[1.65] text-ink/90">
                  {inclusiveCommitments.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </ServicePageLayout>
  );
}
