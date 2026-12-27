import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ArticleCover } from "@/components/article-cover";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { Notice } from "@/components/notice";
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
        description="Explore accessible editorial guides covering relationships, positive parenting, child development, caregiving, workplace well-being and everyday resilience. Every resource is developed for general education—not individual diagnosis or treatment."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources" },
        ]}
        surface="ivory"
      />

      {/* Editorial Transparency Notice */}
      <section className="border-b border-line/80 bg-paper py-8 sm:py-10">
        <Container>
          <Notice variant="draft" title="Editorial preview — awaiting clinical review">
            <p>
              The ten topics listed below are <strong>draft editorial briefs</strong>{" "}
              prepared from our content plan (<code className="rounded bg-paper px-1 py-0.5 text-xs">docs/25-article-starters.md</code>).
              Full articles, verified references and review dates will be published
              only after source verification and explicit clinical approval by the
              client.
            </p>
          </Notice>
        </Container>
      </section>

      {/* Featured Editorial Brief */}
      {featured ? (
        <section
          aria-labelledby="featured-resource-heading"
          className="bg-ivory py-14 sm:py-20"
        >
          <Container>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Featured Editorial Brief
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
                    <span className="inline-flex items-center rounded-full border border-mauve/55 bg-[#F9F2F6] px-2.5 py-0.5 text-[0.72rem] font-medium text-[#6E3B56]">
                      Draft brief · Coming soon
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
                    {featured.audience} · Awaiting clinical review
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <Button
                      href={`/resources/${featured.slug}`}
                      variant="primary"
                    >
                      View Draft Outline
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
            description="Search by keyword or filter across the five content pillars to preview upcoming educational articles."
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
        eyebrow="Looking for Personal Support?"
        title="Articles offer general perspective—not individual guidance."
        description="If you would like to explore whether a session or educational conversation may be suitable for your situation, you can send a general enquiry."
        primaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        secondaryAction={{ label: "Explore Support Areas", href: "/support" }}
        note="This website is not an emergency service. If you or someone else is in immediate danger, call 112 in India or visit the Emergency Support page."
        tone="ivory"
      />
    </>
  );
}
