"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DropdownNavigation } from "@/components/dropdown-navigation";
import { primaryNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function DesktopNavigation() {
  const pathname = usePathname();

  function navLinkClasses(active: boolean) {
    return cn(
      "inline-flex items-center rounded-md px-2.5 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-150",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
      active
        ? "text-primary underline decoration-primary/70 decoration-2 underline-offset-[6px]"
        : "text-ink/85 hover:text-primary",
    );
  }

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-1.5">
      {primaryNavigation.beforeDropdown.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={navLinkClasses(active)}
          >
            {item.label}
          </Link>
        );
      })}

      <DropdownNavigation
        label={primaryNavigation.supportDropdown.label}
        overviewHref={primaryNavigation.supportDropdown.overviewHref}
        overviewLabel={primaryNavigation.supportDropdown.overviewLabel}
        items={primaryNavigation.supportDropdown.items}
      />

      {primaryNavigation.afterDropdown.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={navLinkClasses(active)}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
