import { ArticleCard } from "@/components/article-card";
import { RoutePlaceholder } from "@/components/route-placeholder";
import { draftArticles } from "@/lib/articles";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Wellness Articles & Resources | Mindful Life",
  description:
    "Explore accessible articles and resources on relationships, parenting, caregiving, workplace well-being and individual resilience.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 4"
      title="Resources"
      description="Placeholder for the Resources library defined in docs/14-resources-content-strategy.md and docs/25-article-starters.md."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
      plannedSections={[
        "Accessible keyword search with no-results state",
        "Five content pillar filter chips with live result count",
        "All 10 starter briefs clearly marked as Draft / awaiting clinical review",
        "General education disclaimer and related support pathways",
      ]}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {draftArticles.map((article) => (
          <ArticleCard
            key={article.slug}
            title={article.title}
            summary={article.summary}
            pillar={article.pillar}
            href={`/resources/${article.slug}`}
            reviewStatus={article.reviewStatus}
            publishedAt={article.publishedAt}
          />
        ))}
      </div>
    </RoutePlaceholder>
  );
}
