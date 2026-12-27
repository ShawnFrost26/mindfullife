import Link from "next/link";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { DesktopNavigation } from "@/components/desktop-navigation";
import { MobileNavigation } from "@/components/mobile-navigation";
import { primaryNavigation } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/85 bg-ivory/95 backdrop-blur-md">
      {/* Primary navigation bar */}
      <Container className="flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
        <Link
          href="/"
          aria-label={`${siteConfig.fullName} — Home`}
          className="group flex min-w-0 shrink flex-col rounded-sm leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span className="font-display text-[1.45rem] tracking-[-0.02em] text-ink transition-colors group-hover:text-primary sm:text-[1.6rem]">
            {siteConfig.brandName}
          </span>
          <span className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted-ink">
            {siteConfig.brandSubline}
          </span>
        </Link>

        <DesktopNavigation />

        <div className="flex shrink-0 items-center gap-3">
          {/* Wrapper controls responsive visibility so Button's base inline-flex never overrides hidden */}
          <div className="hidden lg:block">
            <Button
              href={primaryNavigation.primaryCta.href}
              variant="primary"
              size="sm"
            >
              {primaryNavigation.primaryCta.label}
            </Button>
          </div>

          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}
