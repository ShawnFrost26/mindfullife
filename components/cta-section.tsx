import type { ReactNode } from "react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  primaryAction: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  note?: ReactNode;
  tone?: "mist" | "forest" | "ivory";
  className?: string;
}

export function CTASection({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  note,
  tone = "mist",
  className,
}: CTASectionProps) {
  const isForest = tone === "forest";

  return (
    <section
      className={cn(
        "py-14 sm:py-20 lg:py-24",
        tone === "mist" && "bg-mist/65 border-t border-line/80",
        tone === "ivory" && "bg-ivory border-t border-line/80",
        tone === "forest" && "bg-forest text-paper",
        className,
      )}
    >
      <Container>
        <div
          className={cn(
            "rounded-[24px] px-6 py-10 sm:px-10 sm:py-14 lg:px-14",
            isForest
              ? "border border-paper/15 bg-ink/15"
              : "border border-line bg-paper shadow-[0_1px_2px_rgba(37,54,51,0.03)]",
          )}
        >
          <div className="mx-auto max-w-2xl text-center">
            {eyebrow ? (
              <p
                className={cn(
                  "mb-3 text-xs font-semibold uppercase tracking-[0.14em]",
                  isForest ? "text-mist" : "text-forest",
                )}
              >
                {eyebrow}
              </p>
            ) : null}

            <h2
              className={cn(
                "font-display text-[1.75rem] leading-[1.16] tracking-[-0.015em] text-balance sm:text-[2.25rem]",
                isForest ? "text-paper" : "text-ink",
              )}
            >
              {title}
            </h2>

            {description ? (
              <div
                className={cn(
                  "mx-auto mt-4 max-w-[56ch] text-base leading-[1.68]",
                  isForest ? "text-mist/95" : "text-muted-ink",
                )}
              >
                {description}
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Button
                href={primaryAction.href}
                variant={isForest ? "secondary" : "primary"}
                size="lg"
                className={isForest ? "bg-paper text-ink border-paper hover:bg-ivory" : undefined}
              >
                {primaryAction.label}
              </Button>
              {secondaryAction ? (
                <Button
                  href={secondaryAction.href}
                  variant={isForest ? "outline-light" : "secondary"}
                  size="lg"
                >
                  {secondaryAction.label}
                </Button>
              ) : null}
            </div>

            {note ? (
              <p
                className={cn(
                  "mx-auto mt-6 max-w-[56ch] text-xs leading-relaxed sm:text-[0.8125rem]",
                  isForest ? "text-mist/85" : "text-muted-ink",
                )}
              >
                {note}
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
