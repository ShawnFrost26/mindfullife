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
  "Managing parental stress and uncertainty.",
  "Understanding when an individual developmental, educational or medical assessment may be needed.",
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
  "Do not frame neurodivergence as a defect or use shame-based language.",
  "Do not blame parents for developmental or behavioural differences.",
  "Avoid identifiable child stories, photographs or case details on this website.",
];

export default function ChildDevelopmentPage() {
  return (
    <ServicePageLayout
      slug="child-development"
      breadcrumbLabel="Child Development & Parent Support"
      categoryLabel="Parent Psychoeducation & Structured Guidance"
      heroTitle="Understanding your child's needs starts with listening and learning."
      heroDescription="When a child is finding things difficult, parents can have questions, worries and many different feelings. Parent support can offer a calm space to understand concerns, explore everyday strategies and consider the right next steps."
      visualCaption="Placeholder visual — approved natural-light photography to be added."
      situations={[
        "Wondering how to make sense of questions about attention, activity or sensory needs.",
        "Looking for calmer routines around homework, transitions, sleep or family mealtimes.",
        "Preparing constructive questions before a school meeting or clinical consultation.",
        "Balancing differing views and expectations among parents or extended family members.",
        "Feeling uncertain, tired or worried while trying to support your child thoughtfully.",
        "Wanting clear information on which specialist assessment may be relevant to explore.",
      ]}
      covers={[
        "Parent psychoeducation explaining general concepts around ADHD, autism and developmental differences.",
        "Structured guidance for everyday home routines, communication and supportive responses.",
        "Support with school conversations, shared family understanding and parental well-being.",
        "Thinking through appropriate next steps and specialist referral options when needed.",
      ]}
      limitations={[
        "A formal diagnosis of ADHD, autism or any other developmental or behavioural condition.",
        "A substitute for an individual assessment by an appropriately qualified specialist.",
        "A fixed programme promising to cure, treat or change a child's behaviour.",
        "A direct channel for children to submit personal information online.",
      ]}
      boundaryNote={
        <p>
          Note: Please do not enter a child&apos;s full name, date of birth,
          school records or detailed medical history in the public website
          enquiry form. Share only the broad area you would like to discuss.
        </p>
      }
      referralTitle="When a specialist referral may be needed"
      referralBody={
        <>
          <p>
            A child may need assessment or ongoing support from an appropriately
            qualified professional depending on their individual needs and local
            availability. Relevant professionals may include:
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
          question: "Does online parent guidance replace a developmental assessment?",
          answer:
            "No. Parent psychoeducation and guidance can help you understand concerns and prepare questions, but they are not a formal diagnosis or a substitute for an individual assessment by a qualified specialist.",
        },
        {
          question: "Will my child be labelled through a session?",
          answer:
            "No. The focus is on understanding behaviour in context using respectful, strengths-based language—not applying labels or blame.",
        },
        {
          question: "What should I include in the enquiry form?",
          answer:
            "Share only your preferred contact method and the broad topic (for example, Child Development & Parent Support). Please do not enter detailed information about a child on the website form.",
        },
        {
          question: "Who attends parent support sessions?",
          answer:
            "These offerings focus on parent and caregiver guidance. Before any service involving a minor is arranged, the exact consent, safeguarding and guardian process must be confirmed clearly.",
        },
      ]}
      ctaTitle="You do not need to have every answer before reaching out."
      ctaDescription="Share only the broad area you would like to discuss. Please do not enter detailed information about a child in the website form."
    >
      {/* Areas of Parent Support & Inclusive Language */}
      <section className="border-t border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Areas of Parent Support"
                title="Calm, strengths-based guidance for families"
                description="Depending on the agreed scope, sessions may offer parent psychoeducation, structured guidance and support with everyday coping—helping caregivers think clearly about what may support their child best."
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
