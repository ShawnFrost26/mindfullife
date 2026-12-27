import Link from "next/link";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { DesktopNavigation } from "@/components/desktop-navigation";
import { EmergencySupportLink } from "@/components/emergency-support-link";
import { MobileNavigation } from "@/components/mobile-navigation";
import { primaryNavigation } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/85 bg-ivory/95 backdrop-blur-md">
      {/* Unobtrusive global safety utility strip (docs/04, docs/20, docs/22) */}
      <div className="border-b border-line/65 bg-mist/45">
        <Container className="flex min-h-9 items-center justify-between gap-3 py-1">
          <p className="text-[0.75rem] leading-tight text-muted-ink">
            <span className="sm:hidden">Not an emergency service.</span>
            <span className="hidden sm:inline">
              Online support and educational resources — not an emergency service.
            </span>
          </p>
          <EmergencySupportLink variant="utility" className="shrink-0 whitespace-nowrap" />
        </Container>
      </div>

      {/* Primary navigation bar */}
      <Container className="flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
        <Link
          href="/"
          aria-label={`${siteConfig.fullName} — Home`}
          className="group flex shrink-0 flex-col rounded-sm leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span className="font-display text-[1.45rem] tracking-[-0.02em] text-ink transition-colors group-hover:text-primary sm:text-[1.6rem]">
            {siteConfig.brandName}
          </span>
          <span className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted-ink">
            {siteConfig.brandSubline}
          </span>
        </Link>

        <DesktopNavigation />

        <div className="flex items-center gap-3">
          <Button
            href={primaryNavigation.primaryCta.href}
            variant="primary"
            className="hidden min-h-11 px-5 py-2 text-[0.9rem] lg:inline-flex"
          >
            {primaryNavigation.primaryCta.label}
          </Button>

          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}
