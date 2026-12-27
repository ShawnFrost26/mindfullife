import {
  localArticleRecords,
  type ArticlePillar,
  type ArticleRecord,
  type ArticleReference,
  type ArticleReviewStatus,
} from "@/content/articles";

export type {
  ArticlePillar,
  ArticleRecord as Article,
  ArticleReference,
  ArticleReviewStatus,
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
 * Selects one brief from distinct content pillars for the Homepage preview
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
 * Calculates reading time strictly from actual published body text.
 * Returns null when body content is empty (draft briefs / coming soon),
 * ensuring no fabricated reading times are ever displayed (docs/14 & docs/22).
 */
export function calculateReadingTimeMinutes(body: string[]): number | null {
  if (!body || body.length === 0) return null;
  const words = body
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  if (words === 0) return null;
  return Math.max(1, Math.round(words / 200));
}
