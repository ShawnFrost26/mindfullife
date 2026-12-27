import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/notice";
import { RoutePlaceholder } from "@/components/route-placeholder";
import { draftArticles, getArticleBySlug } from "@/lib/articles";
import { createPageMetadata } from "@/lib/metadata";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return draftArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return createPageMetadata({
      title: "Resource Not Found | Mindful Life with Dr Sumona",
      description: "The requested resource draft could not be found.",
      path: `/resources/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${article.title} (Draft Outline) | Mindful Life`,
    description: article.summary,
    path: `/resources/${article.slug}`,
    noIndex: true,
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

  return (
    <RoutePlaceholder
      eyebrow={article.pillar}
      phaseLabel="Phase 4"
      title={article.title}
      description={article.summary}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources" },
        { label: article.title },
      ]}
      plannedSections={article.outline}
    >
      <Notice variant="info" title="General education notice">
        <p>{article.disclaimer}</p>
      </Notice>
    </RoutePlaceholder>
  );
}
