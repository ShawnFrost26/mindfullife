import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  tone?: "default" | "light";
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  tone = "default",
  className,
  id,
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.14em]",
            isLight ? "text-mist/90" : "text-primary",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={id}
        className={cn(
          "font-display text-balance leading-[1.15] tracking-[-0.015em]",
          Heading === "h1"
            ? "text-[2.25rem] sm:text-[2.85rem] lg:text-[3.5rem]"
            : Heading === "h2"
              ? "text-[1.75rem] sm:text-[2.15rem] lg:text-[2.5rem]"
              : "text-[1.4rem] sm:text-[1.65rem]",
          isLight ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <div
          className={cn(
            "mt-4 text-base leading-[1.68] sm:text-[1.0625rem]",
            align === "center" ? "mx-auto max-w-[62ch]" : "max-w-[65ch]",
            isLight ? "text-mist/95" : "text-muted-ink",
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  );
}
