import { ExternalLink, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmergencyCardProps {
  badge: string;
  title: string;
  number: string;
  href: string;
  altNumber?: string;
  altHref?: string;
  description: ReactNode;
  note?: string;
  externalUrl?: string;
  externalLabel?: string;
  tone?: "immediate" | "support";
}

export function EmergencyCard({
  badge,
  title,
  number,
  href,
  altNumber,
  altHref,
  description,
  note,
  externalUrl,
  externalLabel,
  tone = "support",
}: EmergencyCardProps) {
  const isImmediate = tone === "immediate";

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[22px] border p-6 sm:p-8",
        isImmediate
          ? "border-[#9C4A3A]/55 bg-[#FCF2F0]"
          : "border-line bg-paper",
      )}
    >
      <p
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.14em]",
          isImmediate ? "text-[#8C3728]" : "text-primary",
        )}
      >
        {badge}
      </p>

      <h2 className="mt-2.5 font-display text-[1.75rem] leading-tight text-ink sm:text-[2rem]">
        {title}
      </h2>

      <p
        className={cn(
          "mt-3 font-display text-[2.25rem] leading-none tracking-[-0.02em] sm:text-[2.6rem]",
          isImmediate ? "text-[#6D281C]" : "text-primary",
        )}
      >
        {number}
      </p>

      <div className="mt-4 flex-1 text-[0.96rem] leading-[1.7] text-ink/90">
        {description}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={href}
          className={cn(
            "inline-flex min-h-12 items-center justify-center gap-2 rounded-[12px] px-5 py-2.5 text-sm font-semibold text-paper transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
            isImmediate
              ? "bg-[#8C3728] hover:bg-[#6D281C]"
              : "bg-primary hover:bg-ink",
          )}
        >
          <Phone aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
          <span>Call {number}</span>
        </a>

        {altNumber && altHref ? (
          <a
            href={altHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[12px] border border-line bg-ivory px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Phone aria-hidden="true" className="h-4 w-4 text-primary" strokeWidth={1.85} />
            <span>{altNumber}</span>
          </a>
        ) : null}
      </div>

      {externalUrl && externalLabel ? (
        <div className="mt-4">
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary underline underline-offset-4 hover:text-ink"
          >
            <span>{externalLabel}</span>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      ) : null}

      {note ? (
        <p className="mt-5 border-t border-line/80 pt-4 text-xs leading-relaxed text-muted-ink">
          {note}
        </p>
      ) : null}
    </article>
  );
}
