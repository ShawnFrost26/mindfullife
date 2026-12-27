import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "@/components/breadcrumb";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  microcopy?: ReactNode;
  aside?: ReactNode;
  surface?: "ivory" | "mist";
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  microcopy,
  aside,
  surface = "ivory",
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "border-b border-line/80 py-14 sm:py-18 lg:py-22",
        surface === "mist" ? "bg-mist/55" : "bg-ivory",
        className,
      )}
    >
      <Container>
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <Breadcrumb items={breadcrumbs} className="mb-6" />
        ) : null}

        <div
          className={cn(
            "grid gap-10",
            aside ? "lg:grid-cols-12 lg:items-center lg:gap-12" : "max-w-3xl",
          )}
        >
          <div className={cn(Boolean(aside) && "lg:col-span-7")}>
            {eyebrow ? (
              <p className="mb-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {eyebrow}
              </p>
            ) : null}

            <h1 className="font-display text-[2.25rem] leading-[1.12] tracking-[-0.018em] text-balance text-ink sm:text-[2.75rem] lg:text-[3.5rem]">
              {title}
            </h1>

            {description ? (
              <div className="mt-5 max-w-[62ch] text-base leading-[1.7] text-muted-ink sm:text-[1.125rem]">
                {description}
              </div>
            ) : null}

            {actions ? (
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                {actions}
              </div>
            ) : null}

            {microcopy ? (
              <p className="mt-5 text-sm leading-relaxed text-muted-ink">
                {microcopy}
              </p>
            ) : null}
          </div>

          {aside ? <div className="lg:col-span-5">{aside}</div> : null}
        </div>
      </Container>
    </section>
  );
}
