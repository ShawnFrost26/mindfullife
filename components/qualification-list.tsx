import { Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface QualificationListProps {
  showNote?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Plain, factual display of supplied qualifications verbatim from docs/00 & docs/06.
 * Never converts a diploma into a protected/regulated professional designation.
 */
export function QualificationList({
  showNote = false,
  compact = false,
  className,
}: QualificationListProps) {
  const { qualifications, qualificationsNote } = siteConfig.doctor;

  return (
    <div className={className}>
      <ul
        className={cn(
          compact ? "flex flex-wrap gap-2" : "divide-y divide-line/80 border-y border-line/80",
        )}
      >
        {qualifications.map((item) =>
          compact ? (
            <li
              key={item}
              className="inline-flex items-center rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-medium text-ink"
            >
              {item}
            </li>
          ) : (
            <li
              key={item}
              className="flex items-start gap-3.5 py-3.5 text-[0.98rem] leading-snug text-ink"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mist text-primary">
                <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
              <span>{item}</span>
            </li>
          ),
        )}
      </ul>

      {showNote ? (
        <p className="mt-3.5 text-xs leading-relaxed text-muted-ink">
          {qualificationsNote}
        </p>
      ) : null}
    </div>
  );
}
