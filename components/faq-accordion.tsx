"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  className?: string;
}

/**
 * Accessible FAQ accordion (docs/22).
 * Never hide critical emergency or urgent-care information inside an accordion.
 */
export function FaqAccordion({ items, className }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div
      className={cn(
        "divide-y divide-line overflow-hidden rounded-[20px] border border-line bg-paper",
        className,
      )}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-7 sm:py-5",
                  "transition-colors hover:bg-mist/45",
                  "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary",
                )}
              >
                <span className="text-[0.98rem] font-semibold leading-snug text-ink sm:text-[1.03rem]">
                  {item.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-5 w-5 shrink-0 text-lavender transition-transform duration-200",
                    isOpen && "rotate-180 text-primary",
                  )}
                  strokeWidth={1.85}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-5 pb-5 pt-0.5 text-[0.95rem] leading-[1.7] text-muted-ink sm:px-7 sm:pb-6"
            >
              <p className="max-w-[68ch]">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
