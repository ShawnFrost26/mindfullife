import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ArticlePillar, ArticleReviewStatus } from "@/lib/articles";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  title: string;
  summary: string;
  pillar: ArticlePillar;
  href: string;
  reviewStatus: ArticleReviewStatus;
  publishedAt?: string | null;
  readingTimeMinutes?: number | null;
  audience?: string;
  className?: string;
}

/**
 * Editorial resource card (docs/14 & docs/22).
 * Never displays fabricated reading times, publish dates, or reviewer attributions.
 */
export function ArticleCard({
  title,
  summary,
  pillar,
  href,
  reviewStatus,
  publishedAt,
  readingTimeMinutes,
  audience,
  className,
}: ArticleCardProps) {
  const isPublished = reviewStatus === "Published" && Boolean(publishedAt);

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col rounded-[20px] border border-line bg-paper p-6 sm:p-7",
        "shadow-[0_1px_2px_rgba(46,38,61,0.03)] transition-all duration-250 ease-out",
        "hover:border-lavender/75 hover:shadow-[0_10px_30px_-18px_rgba(46,38,61,0.2)] hover:-translate-y-0.5",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        className,
      )}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-full bg-mist px-3 py-1 text-xs font-medium text-primary">
          {pillar}
        </span>
        {!isPublished ? (
          <span className="inline-flex items-center rounded-full border border-mauve/55 bg-[#F9F2F6] px-2.5 py-0.5 text-[0.72rem] font-medium text-[#6E3B56]">
            {reviewStatus === "Draft" ? "Draft brief · Coming soon" : reviewStatus}
          </span>
        ) : null}
      </div>

      <h3 className="font-display text-[1.3rem] leading-[1.28] tracking-[-0.01em] text-ink sm:text-[1.4rem]">
        {title}
      </h3>

      <p className="mt-3 flex-1 text-[0.95rem] leading-[1.65] text-muted-ink">
        {summary}
      </p>

      {audience ? (
        <p className="mt-4 text-xs text-muted-ink">
          <span className="font-medium text-ink">Intended for:</span> {audience}
        </p>
      ) : null}

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-line/70 pt-4 text-sm">
        <span className="text-xs text-muted-ink">
          {isPublished
            ? [
                publishedAt,
                readingTimeMinutes ? `${readingTimeMinutes} min read` : null,
              ]
                .filter(Boolean)
                .join(" · ")
            : "Awaiting clinical review"}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-primary">
          <span>{isPublished ? "Read article" : "View outline"}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.85}
          />
        </span>
      </div>
    </Link>
  );
}
