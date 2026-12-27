import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import { ArticleCover } from "@/components/article-cover";
import { Breadcrumb } from "@/components/breadcrumb";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { SectionHeading } from "@/components/section-heading";
import {
  calculateReadingTimeMinutes,
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/articles";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return createPageMetadata({
      title: "Resource Not Found | Mindful Life with Dr Sumona",
      description: "The requested article could not be found.",
      path: `/resources/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${article.title} | Mindful Life`,
    description: article.summary,
    path: `/resources/${article.slug}`,
  });
}

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const readingTimeMinutes = calculateReadingTimeMinutes(article);
  const relatedArticles = getRelatedArticles(article.slug, article.pillar, 3);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: new URL("/", siteConfig.siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resources",
        item: new URL("/resources", siteConfig.siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: new URL(`/resources/${article.slug}`, siteConfig.siteUrl).toString(),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article>
        <header className="border-b border-line/80 bg-ivory py-12 sm:py-16 lg:py-20">
          <Container size="default">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Resources", href: "/resources" },
                { label: article.title },
              ]}
              className="mb-7"
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full bg-mist px-3 py-1 text-xs font-medium text-primary">
                    {article.pillar}
                  </span>
                </div>

                <h1 className="font-display text-[2.1rem] leading-[1.15] tracking-[-0.018em] text-balance text-ink sm:text-[2.65rem] lg:text-[3.1rem]">
                  {article.title}
                </h1>

                <p className="mt-5 max-w-[60ch] text-base leading-[1.72] text-muted-ink sm:text-[1.08rem]">
                  {article.intro}
                </p>

                <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line/80 pt-4 text-xs text-muted-ink sm:text-[0.8125rem]">
                  {article.authorName ? (
                    <div>
                      <dt className="inline font-semibold text-ink">By: </dt>
                      <dd className="inline">{article.authorName}</dd>
                    </div>
                  ) : null}
                  {article.publishedAt ? (
                    <div>
                      <dt className="inline font-semibold text-ink">Published: </dt>
                      <dd className="inline">{article.publishedAt}</dd>
                    </div>
                  ) : null}
                  {readingTimeMinutes ? (
                    <div>
                      <dt className="inline font-semibold text-ink">Reading time: </dt>
                      <dd className="inline">{readingTimeMinutes} min read</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="inline font-semibold text-ink">For: </dt>
                    <dd className="inline">{article.audience}</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-5">
                <ArticleCover pillar={article.pillar} />
              </div>
            </div>
          </Container>
        </header>

        {/* Main Article Body */}
        <section className="bg-paper py-14 sm:py-18 lg:py-22">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="min-w-0 space-y-10 lg:col-span-8">
                {/* Core Reader Question */}
                <div className="rounded-[20px] border border-line bg-ivory p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    Key Question
                  </p>
                  <p className="mt-2 font-display text-[1.4rem] leading-snug text-ink sm:text-[1.55rem]">
                    {article.readerQuestion}
                  </p>
                </div>

                {/* Full Editorial Article Sections */}
                {article.sections.length > 0 ? (
                  <div className="max-w-[68ch] space-y-9">
                    {article.sections.map((section) => (
                      <section key={section.heading} className="space-y-4">
                        <h2 className="font-display text-[1.6rem] leading-[1.22] tracking-[-0.012em] text-ink sm:text-[1.8rem]">
                          {section.heading}
                        </h2>
                        <div className="space-y-4 text-base leading-[1.78] text-ink/90 sm:text-[1.0625rem]">
                          {section.paragraphs.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                ) : (
                  <div className="max-w-[68ch] space-y-5 text-base leading-[1.78] text-ink/90 sm:text-[1.0625rem]">
                    {article.body.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {/* Key Takeaways */}
                <div className="rounded-[22px] border border-line bg-mist/50 p-6 sm:p-8">
                  <h2 className="font-display text-[1.5rem] leading-snug text-ink">
                    Key takeaways
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {article.takeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[0.95rem] leading-[1.65] text-ink/90"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                          strokeWidth={1.75}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs leading-relaxed text-muted-ink">
                  {article.disclaimer}{" "}
                  <Link
                    href="/disclaimer"
                    className="font-medium text-primary underline underline-offset-4 hover:text-ink"
                  >
                    Read Disclaimer
                  </Link>
                  .
                </p>
              </div>

              {/* Clean Sidebar */}
              <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start lg:col-span-4">
                <div className="rounded-[20px] border border-line bg-mist/55 p-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                    Related Support Area
                  </h2>
                  <p className="mt-2 font-display text-[1.35rem] leading-snug text-ink">
                    {article.relatedService.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    Explore what this support area focuses on and how it can
                    support your everyday goals.
                  </p>
                  <div className="mt-5">
                    <Button
                      href={article.relatedService.href}
                      variant="secondary"
                      className="w-full"
                    >
                      Explore {article.relatedService.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                    </Button>
                  </div>
                </div>

                <Link
                  href="/resources"
                  className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-primary hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                  <span>Back to all resources</span>
                </Link>
              </aside>
            </div>
          </Container>
        </section>
      </article>

      {/* Related Articles */}
      <section
        aria-labelledby="related-articles-heading"
        className="border-t border-line/80 bg-ivory py-14 sm:py-20"
      >
        <Container>
          <SectionHeading
            id="related-articles-heading"
            eyebrow="Continue Reading"
            title="Related articles"
          />

          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((item) => (
              <ArticleCard
                key={item.slug}
                title={item.title}
                summary={item.summary}
                pillar={item.pillar}
                href={`/resources/${item.slug}`}
                reviewStatus={item.reviewStatus}
                publishedAt={item.publishedAt}
                readingTimeMinutes={calculateReadingTimeMinutes(item)}
                audience={item.audience}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Relevant Enquiry CTA */}
      <CTASection
        eyebrow="Take a Considered Next Step"
        title="Have a general question about this area?"
        description={`Send a general enquiry about ${article.relatedService.label} to learn how our support can help.`}
        primaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        secondaryAction={{
          label: `Explore ${article.relatedService.label}`,
          href: article.relatedService.href,
        }}
        tone="mist"
      />
    </>
  );
}
