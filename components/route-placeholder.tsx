import type { ReactNode } from "react";
import type { BreadcrumbItem } from "@/components/breadcrumb";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";

interface RoutePlaceholderProps {
  eyebrow?: string;
  phaseLabel: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  plannedSections?: string[];
  children?: ReactNode;
}

/**
 * Clean temporary placeholder for routes scheduled for Phases 2–4.
 * Ensures zero blank pages or broken links during Phase 1 review.
 */
export function RoutePlaceholder({
  eyebrow,
  phaseLabel,
  title,
  description,
  breadcrumbs,
  plannedSections,
  children,
}: RoutePlaceholderProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow ?? phaseLabel}
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
        surface="ivory"
        actions={
          <>
            <Button href="/" variant="secondary">
              Back to Design System Preview
            </Button>
            <Button href="/support" variant="text">
              View Support Areas
            </Button>
          </>
        }
      />

      <section className="py-14 sm:py-20">
        <Container size="narrow" className="space-y-8">
          <Notice variant="draft" title={`Placeholder route — ${phaseLabel}`}>
            <p>
              This route is wired into the navigation and layout shell as part of
              Phase 1. Full copy, imagery, and page-specific components will be
              implemented in <strong>{phaseLabel}</strong> using the approved
              documentation in <code className="rounded bg-paper px-1.5 py-0.5 text-xs">docs/</code>.
            </p>
          </Notice>

          {plannedSections && plannedSections.length > 0 ? (
            <div className="rounded-[20px] border border-line bg-paper p-6 sm:p-8">
              <h2 className="font-display text-[1.45rem] leading-snug text-ink">
                Planned content outline
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed text-muted-ink">
                {plannedSections.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {children}
        </Container>
      </section>
    </>
  );
}
