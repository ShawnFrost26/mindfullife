"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface DropdownNavigationProps {
  label: string;
  overviewHref: string;
  overviewLabel: string;
  items: NavItem[];
}

export function DropdownNavigation({
  label,
  overviewHref,
  overviewLabel,
  items,
}: DropdownNavigationProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const isActive =
    pathname === overviewHref ||
    items.some((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));

  // Close when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on outside click or Escape key
  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleBlur(event: React.FocusEvent<HTMLDivElement>) {
    if (!containerRef.current?.contains(event.relatedTarget as Node | null)) {
      setOpen(false);
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onBlur={handleBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-150",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          isActive || open
            ? "text-primary"
            : "text-ink/85 hover:text-primary",
        )}
      >
        <span className={cn(isActive && "underline decoration-primary/70 decoration-2 underline-offset-[6px]")}>
          {label}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-4 w-4 text-lavender transition-transform duration-200",
            open && "rotate-180 text-primary",
          )}
          strokeWidth={1.85}
        />
      </button>

      {open ? (
        <div
          id={panelId}
          aria-label={`${label} menu`}
          className={cn(
            "absolute left-1/2 top-full z-50 mt-3 w-[340px] -translate-x-1/2",
            "rounded-[20px] border border-line bg-paper p-2.5",
            "shadow-[0_18px_48px_-20px_rgba(46,38,61,0.24)]",
            "dropdown-panel",
          )}
        >
          <div className="mb-1 border-b border-line/70 px-3 pb-2.5 pt-2">
            <Link
              href={overviewHref}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between rounded-lg px-1 py-0.5 text-sm font-semibold text-primary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{overviewLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.85}
              />
            </Link>
          </div>

          <ul className="space-y-0.5">
            {items.map((item) => {
              const itemActive = pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={itemActive ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-[12px] px-3 py-2.5 transition-colors duration-150",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      itemActive
                        ? "bg-mist text-ink"
                        : "hover:bg-mist/65 text-ink",
                    )}
                  >
                    <span className="block text-[0.92rem] font-medium leading-snug text-ink">
                      {item.label}
                    </span>
                    {item.description ? (
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted-ink">
                        {item.description}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
