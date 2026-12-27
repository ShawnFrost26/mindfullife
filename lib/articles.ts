import {
  localArticleRecords,
  type ArticlePillar,
  type ArticleRecord,
  type ArticleReference,
  type ArticleReviewStatus,
  type ArticleSection,
} from "@/content/articles";

export type {
  ArticlePillar,
  ArticleRecord as Article,
  ArticleReference,
  ArticleReviewStatus,
  ArticleSection,
};

export const articlePillars: ArticlePillar[] = [
  "Relationship Alignment",
  "Child Development & Parent Support",
  "Caregiver Resilience",
  "Workplace Well-being",
  "Individual Resilience",
];

/**
 * Content adapter layer (docs/18-tech-implementation.md).
 * Swap `localArticleRecords` for a headless CMS fetch (e.g., Sanity / Storyblok)
 * without rewriting page or UI components.
 */
export const draftArticles: ArticleRecord[] = localArticleRecords;

export function getAllArticles(): ArticleRecord[] {
  return localArticleRecords;
}

export function getFeaturedArticle(): ArticleRecord | undefined {
  return localArticleRecords.find((article) => article.featured) ?? localArticleRecords[0];
}

/**
 * Selects one article from distinct content pillars for the Homepage preview
 * to avoid presenting a single audience as the only priority (docs/14).
 */
export function getDiversePreviewArticles(limit = 3): ArticleRecord[] {
  const seen = new Set<ArticlePillar>();
  const picks: ArticleRecord[] = [];
  for (const article of localArticleRecords) {
    if (!seen.has(article.pillar)) {
      seen.add(article.pillar);
      picks.push(article);
      if (picks.length >= limit) break;
    }
  }
  return picks;
}

export function getArticleBySlug(slug: string): ArticleRecord | undefined {
  return localArticleRecords.find((article) => article.slug === slug);
}

export function getRelatedArticles(
  currentSlug: string,
  pillar: ArticlePillar,
  limit = 3,
): ArticleRecord[] {
  const samePillar = localArticleRecords.filter(
    (article) => article.slug !== currentSlug && article.pillar === pillar,
  );
  const otherPillars = localArticleRecords.filter(
    (article) => article.slug !== currentSlug && article.pillar !== pillar,
  );
  return [...samePillar, ...otherPillars].slice(0, limit);
}

/**
 * Calculates reading time strictly from actual published article text
 * (`intro`, `sections`, and `body`). Returns null if no content exists.
 */
export function calculateReadingTimeMinutes(article: Pick<ArticleRecord, "intro" | "sections" | "body">): number | null {
  const parts: string[] = [];
  if (article.sections && article.sections.length > 0) {
    if (article.intro) parts.push(article.intro);
    for (const section of article.sections) {
      parts.push(section.heading, ...section.paragraphs);
    }
  } else if (article.body && article.body.length > 0) {
    parts.push(...article.body);
  }

  const combined = parts.join(" ").trim();
  if (!combined) return null;

  const words = combined.split(/\s+/).filter(Boolean).length;
  if (words === 0) return null;
  return Math.max(1, Math.round(words / 200));
}
