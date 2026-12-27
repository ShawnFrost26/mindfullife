"use client";

import { Search, X } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { ArticleCard } from "@/components/article-card";
import { Button } from "@/components/button";
import type { ArticlePillar } from "@/lib/articles";
import { cn } from "@/lib/utils";

export interface ResourceListItem {
  slug: string;
  title: string;
  summary: string;
  pillar: ArticlePillar;
  audience: string;
  reviewStatus: "Idea" | "Draft" | "Clinical review" | "Approved" | "Published" | "Needs update";
  publishedAt: string | null;
  readingTimeMinutes: number | null;
}

interface ResourceBrowserProps {
  articles: ResourceListItem[];
  pillars: ArticlePillar[];
}

export function ResourceBrowser({ articles, pillars }: ResourceBrowserProps) {
  const [selectedPillar, setSelectedPillar] = useState<ArticlePillar | "All">("All");
  const [query, setQuery] = useState("");
  const searchId = useId();

  const countsByPillar = useMemo(() => {
    const counts = new Map<ArticlePillar, number>();
    for (const pillar of pillars) {
      counts.set(
        pillar,
        articles.filter((article) => article.pillar === pillar).length,
      );
    }
    return counts;
  }, [articles, pillars]);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesPillar =
        selectedPillar === "All" || article.pillar === selectedPillar;

      if (!matchesPillar) return false;
      if (!normalizedQuery) return true;

      return (
        article.title.toLowerCase().includes(normalizedQuery) ||
        article.summary.toLowerCase().includes(normalizedQuery) ||
        article.pillar.toLowerCase().includes(normalizedQuery) ||
        article.audience.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [articles, query, selectedPillar]);

  const hasActiveFilters = selectedPillar !== "All" || query.trim().length > 0;

  function resetFilters() {
    setSelectedPillar("All");
    setQuery("");
  }

  return (
    <div className="space-y-8">
      {/* Controls bar: Search + Pillar Filter Chips */}
      <div className="rounded-[22px] border border-line bg-paper p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full max-w-md">
            <label
              htmlFor={searchId}
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-muted-ink"
            >
              Search resources
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-lavender"
                strokeWidth={1.85}
              />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search topics, e.g. marriage, ADHD, dementia, stress"
                className={cn(
                  "min-h-11 w-full rounded-[12px] border border-line bg-ivory pl-10 pr-10 text-sm text-ink",
                  "placeholder:text-muted-ink/70 transition-colors",
                  "hover:border-lavender/70 focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                )}
              />
              {query.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-ink transition-colors hover:bg-mist hover:text-ink focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                </button>
              ) : null}
            </div>
          </div>

          <p
            aria-live="polite"
            className="text-sm text-muted-ink"
          >
            Showing{" "}
            <strong className="font-semibold text-ink">
              {filteredArticles.length}
            </strong>{" "}
            of {articles.length} editorial draft{" "}
            {articles.length === 1 ? "brief" : "briefs"}
            {selectedPillar !== "All" ? ` in ${selectedPillar}` : ""}
          </p>
        </div>

        {/* Category filter chips */}
        <div
          role="group"
          aria-label="Filter resources by category"
          className="mt-5 flex flex-wrap gap-2 border-t border-line/75 pt-5"
        >
          <button
            type="button"
            aria-pressed={selectedPillar === "All"}
            onClick={() => setSelectedPillar("All")}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-[0.8125rem]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              selectedPillar === "All"
                ? "border-primary bg-primary text-paper"
                : "border-line bg-ivory text-ink hover:border-lavender/75 hover:bg-mist/70",
            )}
          >
            <span>All categories</span>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[0.7rem]",
                selectedPillar === "All"
                  ? "bg-paper/20 text-paper"
                  : "bg-mist text-muted-ink",
              )}
            >
              {articles.length}
            </span>
          </button>

          {pillars.map((pillar) => {
            const active = selectedPillar === pillar;
            const count = countsByPillar.get(pillar) ?? 0;

            return (
              <button
                key={pillar}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedPillar(pillar)}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-[0.8125rem]",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  active
                    ? "border-primary bg-primary text-paper"
                    : "border-line bg-ivory text-ink hover:border-lavender/75 hover:bg-mist/70",
                )}
              >
                <span>{pillar}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[0.7rem]",
                    active
                      ? "bg-paper/20 text-paper"
                      : "bg-mist text-muted-ink",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results grid or empty state */}
      {filteredArticles.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <ArticleCard
              key={article.slug}
              title={article.title}
              summary={article.summary}
              pillar={article.pillar}
              href={`/resources/${article.slug}`}
              reviewStatus={article.reviewStatus}
              publishedAt={article.publishedAt}
              readingTimeMinutes={article.readingTimeMinutes}
              audience={article.audience}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[22px] border border-line bg-paper px-6 py-12 text-center">
          <h3 className="font-display text-2xl text-ink">
            No matching resources found
          </h3>
          <p className="mx-auto mt-2.5 max-w-[46ch] text-sm leading-relaxed text-muted-ink">
            Try a different keyword or clear the active category filter to view
            all upcoming editorial briefs.
          </p>
          {hasActiveFilters ? (
            <div className="mt-6">
              <Button variant="secondary" onClick={resetFilters}>
                Reset search &amp; filters
              </Button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
