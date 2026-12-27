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

export interface Article {
  slug: string;
  title: string;
  summary: string;
  pillar: ArticlePillar;
  audience: string;
  readerQuestion?: string;
  outline: string[];
  safetyNote?: string;
  authorName: string | null;
  reviewStatus: ArticleReviewStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  publishedAt: string | null;
  updatedAt: string | null;
  references: string[];
  disclaimer: string;
}

export const articlePillars: ArticlePillar[] = [
  "Relationship Alignment",
  "Child Development & Parent Support",
  "Caregiver Resilience",
  "Workplace Well-being",
  "Individual Resilience",
];

const DEFAULT_DISCLAIMER =
  "This outline is an editorial draft prepared for general educational purposes and awaits clinical review before publication. It is not a diagnosis, medical advice, or an individual care plan.";

/**
 * Editorial starter briefs from docs/25-article-starters.md.
 * All entries remain `Draft` until clinically reviewed and approved by the client.
 * Never populate fabricated publishedAt, reviewedBy, reviewedAt, or reading-time values.
 * Full Resources library UI and detail views will be built in Phase 4.
 */
export const draftArticles: Article[] = [
  {
    slug: "conversations-to-have-before-marriage",
    title: "Conversations to Have Before Marriage",
    summary:
      "A practical editorial outline covering expectations, family relationships, finances, boundaries and shared values before marriage.",
    pillar: "Relationship Alignment",
    audience: "Engaged couples",
    readerQuestion: "What topics can couples discuss before marriage?",
    outline: [
      "Expectations and priorities",
      "Family relationships and roles",
      "Finances and everyday responsibilities",
      "Children and caregiving",
      "Boundaries, conflict and repair",
      "Shared values and questions to take into a conversation",
    ],
    safetyNote: "Avoid claiming a checklist can predict compatibility.",
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DEFAULT_DISCLAIMER,
  },
  {
    slug: "when-a-parent-has-questions-about-adhd",
    title: "When a Parent Has Questions About ADHD: Understanding the Next Steps",
    summary:
      "An overview of how parents can approach questions about attention and activity and why appropriate professional assessment matters.",
    pillar: "Child Development & Parent Support",
    audience: "Parents",
    outline: [
      "General explanation",
      "Different ways attention and activity can appear",
      "Why a proper assessment matters and who may be involved",
      "How to prepare questions without self-diagnosis",
    ],
    safetyNote: "Do not provide diagnostic checklists as a substitute for assessment.",
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DEFAULT_DISCLAIMER,
  },
  {
    slug: "dementia-caregiving-everyday-communication",
    title: "Dementia Caregiving: Small Ways to Make Everyday Communication Easier",
    summary:
      "Editorial brief on person-centred communication, dignity and discussing changes with a loved one's treating clinician.",
    pillar: "Caregiver Resilience",
    audience: "Family caregivers",
    outline: [
      "Person-centred communication and reducing distractions",
      "Simple sentences, allowing time and preserving dignity",
      "Discussing changes with the treating clinician",
    ],
    safetyNote: "No medical instructions or one-size-fits-all behavioural advice.",
    authorName: null,
    reviewStatus: "Draft",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
    updatedAt: null,
    references: [],
    disclaimer: DEFAULT_DISCLAIMER,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return draftArticles.find((article) => article.slug === slug);
}
