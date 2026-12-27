"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/button";
import { EmergencySupportLink } from "@/components/emergency-support-link";
import { primaryNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [supportExpanded, setSupportExpanded] = useState(true);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuId = useId();
  const supportListId = useId();

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape-key handling, scroll lock, and initial focus when opened
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 30);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function linkClasses(active: boolean) {
    return cn(
      "flex min-h-11 items-center rounded-[12px] px-3 py-2.5 text-base font-medium transition-colors",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
      active ? "bg-mist text-primary" : "text-ink hover:bg-mist/60",
    );
  }

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-paper text-ink",
          "transition-colors hover:bg-mist",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        )}
      >
        {open ? (
          <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.85} />
        ) : (
          <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.85} />
        )}
      </button>

      {open ? (
        <>
          {/* Calm backdrop */}
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-x-0 bottom-0 top-[var(--header-offset,104px)] z-40 bg-ink/25 backdrop-blur-[1px]"
          />

          <div
            id={menuId}
            role="dialog"
            aria-modal="false"
            aria-label="Mobile navigation"
            className={cn(
              "fixed inset-x-0 top-[var(--header-offset,104px)] z-50 max-h-[calc(100dvh-var(--header-offset,104px))] overflow-y-auto",
              "border-b border-line bg-ivory px-5 pb-7 pt-4 shadow-[0_20px_50px_-24px_rgba(46,38,61,0.3)]",
              "mobile-drawer",
            )}
          >
            <nav aria-label="Mobile navigation links" className="mx-auto max-w-lg space-y-1">
              {primaryNavigation.beforeDropdown.map((item, idx) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    ref={idx === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={linkClasses(active)}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Support Areas accordion */}
              <div className="rounded-[14px] border border-line/80 bg-paper/70 px-1 py-1">
                <button
                  type="button"
                  aria-expanded={supportExpanded}
                  aria-controls={supportListId}
                  onClick={() => setSupportExpanded((prev) => !prev)}
                  className="flex min-h-11 w-full items-center justify-between rounded-[10px] px-2.5 py-2 text-base font-medium text-ink transition-colors hover:bg-mist/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>{primaryNavigation.supportDropdown.label}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-4 w-4 text-lavender transition-transform duration-200",
                      supportExpanded && "rotate-180 text-primary",
                    )}
                    strokeWidth={1.85}
                  />
                </button>

                {supportExpanded ? (
                  <ul id={supportListId} className="mt-1 space-y-0.5 pb-1 pl-2 pr-1">
                    <li>
                      <Link
                        href={primaryNavigation.supportDropdown.overviewHref}
                        aria-current={
                          pathname === primaryNavigation.supportDropdown.overviewHref
                            ? "page"
                            : undefined
                        }
                        onClick={() => setOpen(false)}
                        className="flex min-h-10 items-center rounded-[10px] px-3 py-2 text-sm font-semibold text-primary hover:bg-mist/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        {primaryNavigation.supportDropdown.overviewLabel}
                      </Link>
                    </li>
                    {primaryNavigation.supportDropdown.items.map((item) => {
                      const active = pathname === item.href;

                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setOpen(false)}
                            className={cn(
                              "flex min-h-10 items-center rounded-[10px] px-3 py-2 text-sm transition-colors",
                              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                              active
                                ? "bg-mist font-medium text-primary"
                                : "text-muted-ink hover:bg-mist/60 hover:text-ink",
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </div>

              {primaryNavigation.afterDropdown.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={linkClasses(active)}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-4">
                <Button
                  href={primaryNavigation.primaryCta.href}
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  {primaryNavigation.primaryCta.label}
                </Button>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
                <span className="text-xs text-muted-ink">
                  Not an emergency service.
                </span>
                <EmergencySupportLink
                  variant="inline"
                  onClick={() => setOpen(false)}
                  className="text-xs"
                />
              </div>
            </nav>
          </div>
        </>
      ) : null}
    </div>
  );
}
