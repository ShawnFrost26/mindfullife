import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ArticleCover } from "@/components/article-cover";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { ResourceBrowser, type ResourceListItem } from "@/components/resource-browser";
import { SectionHeading } from "@/components/section-heading";
import {
  articlePillars,
  calculateReadingTimeMinutes,
  getAllArticles,
  getFeaturedArticle,
} from "@/lib/articles";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Wellness Articles & Resources | Mindful Life",
  description:
    "Explore accessible articles and upcoming educational guides on relationships, parenting, caregiving, workplace well-being and individual resilience.",
  path: "/resources",
});

export default function ResourcesPage() {
  const articles = getAllArticles();
  const featured = getFeaturedArticle();

  const browserItems: ResourceListItem[] = articles.map((article) => ({
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    pillar: article.pillar,
    audience: article.audience,
    reviewStatus: article.reviewStatus,
    publishedAt: article.publishedAt,
    readingTimeMinutes: calculateReadingTimeMinutes(article.body),
  }));

  return (
    <>
      <PageHero
        eyebrow="Resources & Education"
        title="Small insights can open up new ways of thinking."
        description="Explore accessible guides covering relationships, positive parenting, child development, caregiving, workplace well-being and everyday resilience—created for reflection and informed next steps."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources" },
        ]}
        surface="ivory"
      />

      {/* Single calm one-line note */}
      <div className="border-b border-line/80 bg-paper py-4">
        <Container>
          <p className="text-center text-sm text-muted-ink">
            Full articles are being prepared for publication.
          </p>
        </Container>
      </div>

      {/* Featured Guide */}
      {featured ? (
        <section
          aria-labelledby="featured-resource-heading"
          className="bg-ivory py-14 sm:py-20"
        >
          <Container>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Featured Guide
            </p>

            <div className="overflow-hidden rounded-[26px] border border-line bg-paper shadow-[0_1px_2px_rgba(46,38,61,0.03)]">
              <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
                <div className="lg:col-span-5">
                  <ArticleCover pillar={featured.pillar} />
                </div>

                <div className="lg:col-span-7">
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-mist px-3 py-1 text-xs font-medium text-primary">
                      {featured.pillar}
                    </span>
                  </div>

                  <h2
                    id="featured-resource-heading"
                    className="font-display text-[1.75rem] leading-[1.18] tracking-[-0.015em] text-ink sm:text-[2.25rem]"
                  >
                    <Link
                      href={`/resources/${featured.slug}`}
                      className="rounded-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                      {featured.title}
                    </Link>
                  </h2>

                  <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-muted-ink">
                    {featured.intro}
                  </p>

                  <p className="mt-4 text-xs text-muted-ink">
                    <span className="font-semibold text-ink">Intended for:</span>{" "}
                    {featured.audience} · Coming soon
                  </p>

                  <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                    <Button
                      href={`/resources/${featured.slug}`}
                      variant="primary"
                    >
                      Preview Guide
                      <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                    </Button>
                    <Button
                      href={featured.relatedService.href}
                      variant="secondary"
                    >
                      Explore {featured.relatedService.label}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {/* Interactive Search, Category Filters & Grid */}
      <section
        aria-labelledby="library-heading"
        className="border-t border-line/80 bg-mist/40 py-14 sm:py-20 lg:py-24"
      >
        <Container>
          <SectionHeading
            id="library-heading"
            eyebrow="Browse by Theme"
            title="Resource library"
            description="Search by keyword or filter across the five content pillars to preview upcoming educational guides."
            className="mb-9"
          />

          <ResourceBrowser
            articles={browserItems}
            pillars={articlePillars}
          />
        </Container>
      </section>

      {/* General Enquiry CTA */}
      <CTASection
        eyebrow="Personalised Conversations"
        title="Ready to explore support tailored to you?"
        description="Send a general enquiry to learn how our sessions and educational guidance can support your goals."
        primaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        secondaryAction={{ label: "Explore Support Areas", href: "/support" }}
        tone="ivory"
      />
    </>
  );
}
