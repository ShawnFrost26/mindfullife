export type ArticlePillar =
  | "Relationship Alignment"
  | "Child Development & Parent Support"
  | "Caregiver Resilience"
  | "Workplace Well-being"
  | "Individual Resilience";

export type ArticleReviewStatus =
  | "Idea"
  | "Draft"
  | "Clinical review"
  | "Approved"
  | "Published"
  | "Needs update";

export interface ArticleReference {
  title: string;
  source?: string;
  url?: string;
}

export interface ArticleRecord {
  slug: string;
  title: string;
  summary: string;
  pillar: ArticlePillar;
  audience: string;
  readerQuestion: string;
  /** Short intro shown on the article preview/detail page. */
  intro: string;
  /** Editorial outline items from docs/25-article-starters.md. */
  outline: string[];
  /**
   * Approved full-text paragraphs. Kept empty while reviewStatus !== "Published"
   * so unreviewed drafts are never presented as finished clinical advice.
   */
  body: string[];
  /** High-level non-diagnostic reflection takeaways derived strictly from the outline. */
  takeaways: string[];
  /** Editorial/clinical safety boundary note from docs/25-article-starters.md. */
  safetyNote: string;
  /** Related Support Area route for clear next-step navigation. */
  relatedService: {
    label: string;
    href: string;
  };
  /** Populated ONLY once verified and approved by client. */
  authorName: string | null;
  reviewStatus: ArticleReviewStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  publishedAt: string | null;
  updatedAt: string | null;
  /** Populated ONLY with verified authoritative citations after research & review. */
  references: ArticleReference[];
  disclaimer: string;
  featured?: boolean;
}

const DRAFT_DISCLAIMER =
  "This page is an editorial draft brief prepared for general educational planning and has not yet undergone clinical review. It is not a diagnosis, individual medical advice, psychological assessment, or treatment plan.";

/**
 * Decoupled local content source containing all 10 editorial starter briefs
 * from docs/25-article-starters.md.
 *
 * Replace this module (inside lib/articles.ts) with a Sanity, Storyblok, or MDX
 * loader in the future without modifying page or UI components.
 *
 * Never fabricate authorName, reviewedBy, reviewedAt, publishedAt, reading times,
 * or clinical citations.
 */
export const localArticleRecords: ArticleRecord[] = [
  // --- Relationship Alignment ---
  {
    slug: "conversations-to-have-before-marriage",
    title: "Conversations to Have Before Marriage",
    summary:
      "A practical editorial outline covering expectations, family relationships, finances, boundaries and shared values before marriage.",
    pillar: "Relationship Alignment",
    audience: "Engaged couples",
    readerQuestion: "What topics can couples discuss before marriage?",
    intro:
      "Preparing for marriage involves far more than planning a ceremony. This upcoming guide outlines thoughtful topics couples may choose to explore together—with openness, curiosity and respect for differing family backgrounds.",
    outline: [
      "Expectations and priorities for everyday life",
      "Family relationships, living arrangements and roles",
      "Finances and shared responsibilities",
      "Views on children and future caregiving",
      "Personal boundaries, conflict styles and repair",
      "Shared values and practical questions to take into a conversation",
    ],
    body: [],
    takeaways: [
      "Approach pre-marital conversations as an opportunity to understand each other, not as a test to pass.",
      "Clarifying family roles, finances and boundaries early can reduce unspoken assumptions.",
      "No checklist can predict compatibility or guarantee a specific relationship outcome.",
    ],
    safetyNote:
      "Avoid claiming that a checklist or conversation guide can predict compatibility or guarantee relationship outcomes.",
    relatedService: {
      label: "Couples & Parenting",
      href: "/support/couples-parenting",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
    featured: true,
  },
  {
    slug: "listening-during-a-difficult-conversation",
    title: "Listening During a Difficult Conversation",
    summary:
      "An editorial brief exploring attentive listening, clarifying questions, pausing when overwhelmed and recognising unsafe conversations.",
    pillar: "Relationship Alignment",
    audience: "Couples",
    readerQuestion: "How can partners listen more thoughtfully when a conversation becomes tense?",
    intro:
      "When emotions run high, it is easy to focus on preparing a reply instead of hearing what the other person is trying to express. This planned article explores calm, respectful communication habits for difficult moments.",
    outline: [
      "Listening to understand versus preparing a reply",
      "Reflecting back what you heard in plain language",
      "Asking calm, clarifying questions",
      "Taking a structured pause when either partner feels overwhelmed",
      "Revisiting the topic at an agreed time",
      "Recognising when a conversation feels unsafe or coercive",
    ],
    body: [],
    takeaways: [
      "Slowing down to reflect back what you heard helps both partners feel respected.",
      "Agreeing to pause and revisit a tense discussion can prevent escalation.",
      "Where there is fear, coercion or risk of harm, individual safety comes before communication exercises.",
    ],
    safetyNote:
      "Include clear safety guidance on recognising when a conversation is unsafe, abusive or coercive, and point to urgent support pathways.",
    relatedService: {
      label: "Couples & Parenting",
      href: "/support/couples-parenting",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
  },
  {
    slug: "positive-parenting-without-perfection",
    title: "Positive Parenting Without the Pressure to Be Perfect",
    summary:
      "An outline focusing on connection, age-appropriate expectations, everyday routines and repairing after tense family moments.",
    pillar: "Relationship Alignment",
    audience: "Parents and caregivers",
    readerQuestion: "How can parents build supportive routines without striving for perfection?",
    intro:
      "Parenting carries plenty of unspoken expectations. This planned article explores respectful, emotionally supportive approaches that prioritise connection and repair over unrealistic ideas of perfection.",
    outline: [
      "Building connection in everyday moments",
      "Setting clear, age-appropriate expectations",
      "Creating predictable, supportive family routines",
      "Emotion coaching and calm responses",
      "Repairing connection after difficult moments or conflict",
      "Drawing on practical support networks",
    ],
    body: [],
    takeaways: [
      "Connection and repair matter more than getting every interaction right.",
      "Expectations and routines work best when tailored to a child's age and individual needs.",
      "Asking for help from family or qualified support is a practical part of caregiving.",
    ],
    safetyNote:
      "Avoid presenting universal discipline prescriptions; consider age, temperament, cultural context and individual needs.",
    relatedService: {
      label: "Couples & Parenting",
      href: "/support/couples-parenting",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
  },

  // --- Child Development & Parent Support ---
  {
    slug: "when-a-parent-has-questions-about-adhd",
    title: "When a Parent Has Questions About ADHD: Understanding the Next Steps",
    summary:
      "An overview of how parents can approach questions about attention and activity and why appropriate professional assessment matters.",
    pillar: "Child Development & Parent Support",
    audience: "Parents",
    readerQuestion: "What should parents consider when they have questions about attention or activity in their child?",
    intro:
      "Noticing ongoing questions around attention, focus or energy can leave parents unsure where to turn. This upcoming guide explains why careful observation and proper professional assessment matter far more than self-diagnosis.",
    outline: [
      "General, accessible explanation of ADHD",
      "Different ways attention and activity can appear across settings",
      "Why a proper individual assessment matters",
      "Which qualified professionals may be involved in assessment and support",
      "How parents can prepare thoughtful questions ahead of appointments",
      "Why self-diagnosis from online checklists should be avoided",
    ],
    body: [],
    takeaways: [
      "Attention and activity differences can look different across children, ages and environments.",
      "Online articles and checklists cannot replace a formal assessment by an appropriately qualified specialist.",
      "Preparing everyday observations and questions helps make specialist consultations more useful.",
    ],
    safetyNote:
      "Do not provide diagnostic checklists or symptom scoring as a substitute for formal individual assessment.",
    relatedService: {
      label: "Child Development & Parent Support",
      href: "/support/child-development",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
  },
  {
    slug: "supporting-child-needs-and-parent-wellbeing",
    title: "Supporting a Child's Needs While Caring for Your Own Well-being",
    summary:
      "An editorial brief for parents navigating developmental or behavioural needs while protecting their own steadiness and support.",
    pillar: "Child Development & Parent Support",
    audience: "Parents of children with developmental or behavioural needs",
    readerQuestion: "How can parents support a child thoughtfully while also caring for themselves?",
    intro:
      "Supporting a child who is finding parts of everyday life challenging can bring uncertainty, extra planning and emotional fatigue. This draft brief outlines practical ways families can care for both the child and the adults supporting them.",
    outline: [
      "Acknowledging uncertainty and mixed feelings without blame",
      "Building practical, predictable family routines",
      "Approaching school conversations constructively",
      "Sharing caregiving responsibilities across the household",
      "Knowing when and where to seek parent or specialist support",
    ],
    body: [],
    takeaways: [
      "Uncertainty is a common experience for families navigating developmental or behavioural questions.",
      "Shared routines and constructive school communication can ease day-to-day pressure.",
      "Parent well-being is a meaningful part of supporting a child over time.",
    ],
    safetyNote:
      "Use strengths-based, non-blaming language. Do not include identifiable child stories or imply online parent guidance replaces clinical assessment.",
    relatedService: {
      label: "Child Development & Parent Support",
      href: "/support/child-development",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
  },

  // --- Caregiver Resilience ---
  {
    slug: "dementia-caregiving-everyday-communication",
    title: "Dementia Caregiving: Small Ways to Make Everyday Communication Easier",
    summary:
      "Editorial brief on person-centred communication, dignity and discussing changes with a loved one's treating clinician.",
    pillar: "Caregiver Resilience",
    audience: "Family caregivers",
    readerQuestion: "What gentle communication principles may help when caring for someone living with dementia?",
    intro:
      "Changes in memory and language can make everyday conversations feel unfamiliar for both families and the person living with dementia. This planned resource focuses on calm, dignity-preserving principles and working closely with clinicians.",
    outline: [
      "Person-centred communication that respects dignity",
      "Reducing background noise and distractions",
      "Using clear, simple sentences and a calm pace",
      "Allowing extra time to listen and respond",
      "Noting and discussing changes with the person's treating clinician",
    ],
    body: [],
    takeaways: [
      "Calm surroundings and unhurried pacing can support more dignified everyday interactions.",
      "Communication strategies should always adapt to the individual person rather than rigid rules.",
      "Sudden confusion or noticeable changes should be discussed promptly with a treating clinician.",
    ],
    safetyNote:
      "No individual medical instructions, medication advice or one-size-fits-all behavioural prescriptions. Highlight prompt medical review for sudden deterioration.",
    relatedService: {
      label: "Caregivers & Family Support",
      href: "/support/caregivers-family",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
  },
  {
    slug: "caregiver-fatigue-why-your-wellbeing-matters",
    title: "Caregiver Fatigue: Why Your Well-being Matters Too",
    summary:
      "An outline addressing the emotional load of caregiving, sharing responsibilities, respite options and when to seek support.",
    pillar: "Caregiver Resilience",
    audience: "Family caregivers",
    readerQuestion: "How can family caregivers recognise strain and protect their own sustainability?",
    intro:
      "Caring for a loved one can be meaningful and exhausting at the same time. This draft brief explores the emotional load caregivers often carry and practical ways to bring shared care and support into the picture.",
    outline: [
      "Recognising the ongoing emotional and physical load of caregiving",
      "Common signs that additional support may be helpful",
      "Sharing responsibilities realistically within a family",
      "Exploring respite options and practical support networks",
      "Knowing when to seek professional or urgent care",
    ],
    body: [],
    takeaways: [
      "Feeling tired or overwhelmed does not mean you care any less.",
      "Sharing responsibilities and asking for help help make caregiving more sustainable.",
      "Persistent distress or urgent safety concerns warrant appropriate professional support.",
    ],
    safetyNote:
      "Avoid promising to eliminate caregiver stress. Clearly distinguish general caregiver support from medical or crisis care.",
    relatedService: {
      label: "Caregivers & Family Support",
      href: "/support/caregivers-family",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
  },

  // --- Workplace Well-being ---
  {
    slug: "work-stress-difficulty-switching-off",
    title: "Work Stress and the Difficulty of Switching Off",
    summary:
      "An editorial outline exploring workload boundaries, transition rituals, realistic recovery time and when to seek further support.",
    pillar: "Workplace Well-being",
    audience: "Professionals",
    readerQuestion: "Why can it feel so difficult to disconnect from work, and what small shifts may help?",
    intro:
      "Even after a workday ends, attention and tension can linger into evenings and rest time. This upcoming article examines simple boundaries and transition habits—alongside knowing when deeper support may help.",
    outline: [
      "Workload pressures and blurred work-home boundaries",
      "Small transition rituals between work mode and personal time",
      "Approaching recovery realistically in busy schedules",
      "Constructive communication around capacity and expectations",
      "Recognising when further professional support may be appropriate",
    ],
    body: [],
    takeaways: [
      "Small transition cues can help mark the shift between work demands and personal time.",
      "No single habit fits every job or schedule; practical adjustments work best.",
      "Ongoing distress that affects sleep, relationships or daily functioning warrants further support.",
    ],
    safetyNote:
      "Avoid quick-fix promises or implying individual rituals solve systemic workplace pressures alone.",
    relatedService: {
      label: "Professional Stress & Burnout",
      href: "/support/workplace-wellbeing",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
  },
  {
    slug: "burnout-awareness-work-related-exhaustion",
    title: "Burnout Awareness: Understanding Work-related Exhaustion",
    summary:
      "A careful brief distinguishing everyday tiredness from persistent work-related strain using authoritative references.",
    pillar: "Workplace Well-being",
    audience: "Professionals and managers",
    readerQuestion: "How is burnout understood thoughtfully, and how does it differ from ordinary tiredness?",
    intro:
      "The word burnout is widely used, yet careful definitions matter. This planned guide explores work-related exhaustion with reference to authoritative frameworks, highlighting both workplace contributors and when clinical review may help.",
    outline: [
      "Careful definition using authoritative references (subject to clinical review)",
      "Distinguishing everyday tiredness from persistent work-related strain",
      "Workplace contributors alongside individual context",
      "Individual and organisational ways to respond thoughtfully",
      "When professional medical or mental health assessment is appropriate",
    ],
    body: [],
    takeaways: [
      "Burnout is a concept requiring careful, context-aware framing rather than casual self-labelling.",
      "Workplace environments and demands play a central role alongside individual coping.",
      "Do not rely on online quizzes to diagnose burnout or rule out health conditions.",
    ],
    safetyNote:
      "Do not offer a self-diagnosis quiz. Clinical reviewer must confirm exact ICD-11 wording and current authoritative references before publication.",
    relatedService: {
      label: "Professional Stress & Burnout",
      href: "/support/workplace-wellbeing",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
  },

  // --- Individual Resilience ---
  {
    slug: "building-a-personal-support-routine",
    title: "Building a Personal Support Routine That Fits Real Life",
    summary:
      "An outline on starting small with realistic routines, rest, social connection and recognising when extra support is needed.",
    pillar: "Individual Resilience",
    audience: "Adults balancing several responsibilities",
    readerQuestion: "How can adults build simple, sustainable support routines amid full schedules?",
    intro:
      "Well-being advice often assumes unlimited free time. This planned article looks at smaller, realistic habits around rest, reflection and social connection—while staying honest about when lifestyle steps are not enough on their own.",
    outline: [
      "Starting small with realistic, repeatable habits",
      "Designing routines that bend around real responsibilities",
      "Staying connected with trusted social support",
      "General education on sleep and everyday rest",
      "Quiet reflection and noticing early signs of strain",
      "Recognising when lifestyle suggestions are not enough",
    ],
    body: [],
    takeaways: [
      "Small, manageable routines are often easier to sustain than ambitious overhauls.",
      "Everyday habits complement—but never replace—clinical care when distress persists.",
      "Support can mean trusted friends and family as well as qualified professionals.",
    ],
    safetyNote:
      "Avoid prescribing rigid wellness plans or implying lifestyle habits can resolve clinical mental health or medical conditions.",
    relatedService: {
      label: "Individual Wellness",
      href: "/support/individual-wellness",
    },
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DRAFT_DISCLAIMER,
  },
];
