export type ServiceIconName =
  | "heart-handshake"
  | "sparkles"
  | "hand-heart"
  | "briefcase"
  | "leaf";

export type ServiceCategoryLabel =
  | "Counselling / Guidance / Psychoeducation (scope confirmed before sessions)"
  | "Parent Psychoeducation & Structured Guidance"
  | "Caregiver Education & Emotional Support"
  | "Workplace Stress & Resilience Support"
  | "Individual Wellness & Resilience Support";

export interface Service {
  slug: string;
  href: string;
  title: string;
  shortDescription: string;
  intro: string;
  categoryLabel: ServiceCategoryLabel;
  whatItMayCover: string[];
  whatItIsNot: string[];
  referralNote: string;
  ctaLabel: string;
  iconName: ServiceIconName;
  seoTitle: string;
  seoDescription: string;
}

/**
 * Typed local service definitions grounded in docs/05 and docs/07–12.
 * Full detailed page copy will be built in Phase 3.
 */
export const services: Service[] = [
  {
    slug: "couples-parenting",
    href: "/support/couples-parenting",
    title: "Couples & Parenting",
    shortDescription:
      "Build healthier communication, navigate relationship changes, and explore positive, emotionally supportive parenting.",
    intro:
      "Thoughtful support for communication, shared expectations, family changes and emotionally supportive parenting.",
    categoryLabel:
      "Counselling / Guidance / Psychoeducation (scope confirmed before sessions)",
    whatItMayCover: [
      "Pre-marital discussions on expectations, values, roles and boundaries",
      "Post-marital communication patterns, listening and shared problem-solving",
      "Positive, age-appropriate parenting approaches and everyday routines",
    ],
    whatItIsNot: [
      "A promise of compatibility, reconciliation or a guaranteed relationship outcome",
      "Suitable for joint sessions where abuse, coercion, intimidation or safety risks exist",
    ],
    referralNote:
      "Where there is violence, coercion, abuse or risk of harm, prioritise individual safety and seek appropriate local specialist or emergency support.",
    ctaLabel: "Explore Couples & Parenting",
    iconName: "heart-handshake",
    seoTitle: "Couples & Parenting Support | Mindful Life with Dr Sumona",
    seoDescription:
      "Explore pre-marital and post-marital counselling, relationship communication, conflict navigation and positive parenting guidance.",
  },
  {
    slug: "child-development",
    href: "/support/child-development",
    title: "Child Development & Parent Support",
    shortDescription:
      "Understand your child's needs with guidance and psychoeducation for parents navigating developmental or behavioural concerns.",
    intro:
      "A calm space for parents to understand concerns, explore everyday strategies and consider appropriate next steps.",
    categoryLabel: "Parent Psychoeducation & Structured Guidance",
    whatItMayCover: [
      "General education about ADHD, autism and developmental differences",
      "Supportive home routines, communication and school conversations",
      "Managing parental stress and preparing for assessment conversations",
    ],
    whatItIsNot: [
      "A formal diagnosis of ADHD, autism or another developmental condition",
      "A substitute for individual assessment by an appropriately qualified specialist",
    ],
    referralNote:
      "Children may require assessment by a paediatrician, developmental paediatrician, child and adolescent mental health professional, clinical psychologist, speech-language therapist, occupational therapist or special educator.",
    ctaLabel: "Explore Parent Support",
    iconName: "sparkles",
    seoTitle: "Child Development & Parent Support | Mindful Life",
    seoDescription:
      "Parent guidance and psychoeducation for families navigating ADHD, autism, developmental differences, behavioural and emotional concerns.",
  },
  {
    slug: "caregivers-family",
    href: "/support/caregivers-family",
    title: "Caregivers & Family Support",
    shortDescription:
      "Find space for learning, emotional support and practical coping while caring for someone living with dementia or experiencing distress.",
    intro:
      "Accessible education, emotional support and practical coping ideas for families supporting loved ones.",
    categoryLabel: "Caregiver Education & Emotional Support",
    whatItMayCover: [
      "Understanding dementia in everyday language and dignity-preserving communication",
      "Sharing care responsibilities and recognising caregiver fatigue",
      "Planning questions for the person's treating healthcare team",
    ],
    whatItIsNot: [
      "Individual dementia diagnosis, medication instructions or crisis care",
      "A replacement for prompt medical assessment during acute deterioration",
    ],
    referralNote:
      "Sudden confusion, immediate safety concerns, risk of harm or severe deterioration require prompt medical assessment.",
    ctaLabel: "Explore Caregiver Support",
    iconName: "hand-heart",
    seoTitle: "Caregiver & Family Support | Mindful Life with Dr Sumona",
    seoDescription:
      "Explore dementia caregiver education, emotional support and practical coping guidance for families supporting loved ones.",
  },
  {
    slug: "workplace-wellbeing",
    href: "/support/workplace-wellbeing",
    title: "Professional Stress & Burnout",
    shortDescription:
      "Explore ways to respond to workplace pressure, protect recovery time and build healthier work-life integration.",
    intro:
      "Supportive sessions and educational approaches for responding to work stress, recognising strain and building healthier patterns.",
    categoryLabel: "Workplace Stress & Resilience Support",
    whatItMayCover: [
      "Managing ongoing workload pressure and difficulty switching off",
      "Setting realistic boundaries and protecting recovery habits",
      "Communication and support-seeking in workplace contexts",
    ],
    whatItIsNot: [
      "A clinical diagnosis of burnout or mental health conditions",
      "A replacement for medical or mental health assessment when distress is persistent or severe",
    ],
    referralNote:
      "When distress is persistent, severe or affects day-to-day functioning, an individual medical or mental health assessment may be appropriate.",
    ctaLabel: "Explore Workplace Well-being",
    iconName: "briefcase",
    seoTitle: "Workplace Stress & Burnout Support | Mindful Life",
    seoDescription:
      "Explore practical support for workplace stress, emotional exhaustion, recovery, resilience and healthier work-life integration.",
  },
  {
    slug: "individual-wellness",
    href: "/support/individual-wellness",
    title: "Individual Wellness",
    shortDescription:
      "Reflect on everyday stressors and strengthen emotional resilience, coping skills and healthy routines.",
    intro:
      "Space to reflect on everyday stressors, explore coping skills and consider routines that support emotional well-being.",
    categoryLabel: "Individual Wellness & Resilience Support",
    whatItMayCover: [
      "Emotional awareness, self-reflection and everyday coping strategies",
      "Healthy routines, lifestyle integration and personal boundaries",
      "Navigating life transitions and competing responsibilities",
    ],
    whatItIsNot: [
      "Interchangeable terms for counselling, coaching, psychoeducation or medical consultation",
      "Emergency or crisis intervention",
    ],
    referralNote:
      "The exact nature of a session is clarified before it begins, including when specialist or medical assessment may be more suitable.",
    ctaLabel: "Explore Individual Wellness",
    iconName: "leaf",
    seoTitle: "Individual Wellness & Emotional Resilience | Mindful Life",
    seoDescription:
      "Explore individual wellness sessions focused on coping skills, emotional resilience and healthy lifestyle integration.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
