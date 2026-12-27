import Link from "next/link";
import { Container } from "@/components/container";
import { footerNavigation } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const { doctor, contact } = siteConfig;
  const hasPublishedContact =
    Boolean(contact.publicEmail) ||
    Boolean(contact.publicPhone) ||
    Boolean(contact.serviceAvailability);

  return (
    <footer className="border-t border-ink/10 bg-ink text-mist">
      <Container className="py-14 sm:py-18 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & qualifications summary */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex flex-col rounded-sm leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist"
            >
              <span className="font-display text-[1.6rem] tracking-[-0.02em] text-paper">
                {siteConfig.brandName}
              </span>
              <span className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-mist/75">
                {siteConfig.brandSubline}
              </span>
            </Link>

            <p className="mt-5 max-w-[36ch] text-sm leading-[1.7] text-mist/85">
              {siteConfig.tagline}
            </p>

            <div className="mt-6 rounded-[14px] border border-paper/12 bg-paper/[0.04] p-4">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-mist/75">
                Qualifications
              </p>
              <p className="mt-1.5 text-xs leading-[1.65] text-mist/90">
                {doctor.summary}
              </p>
            </div>
          </div>

          {/* Support areas */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-paper">
              Support Areas
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerNavigation.support.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-sm text-mist/85 transition-colors hover:text-paper hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-paper">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerNavigation.explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-sm text-mist/85 transition-colors hover:text-paper hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-paper">
              Contact
            </h2>

            {hasPublishedContact ? (
              <ul className="mt-4 space-y-2.5 text-sm text-mist/85">
                {contact.publicEmail ? (
                  <li>
                    <a
                      href={`mailto:${contact.publicEmail}`}
                      className="underline-offset-4 hover:text-paper hover:underline"
                    >
                      {contact.publicEmail}
                    </a>
                  </li>
                ) : null}
                {contact.publicPhone ? (
                  <li>
                    <a
                      href={`tel:${contact.publicPhone}`}
                      className="underline-offset-4 hover:text-paper hover:underline"
                    >
                      {contact.publicPhone}
                    </a>
                  </li>
                ) : null}
                {contact.serviceAvailability ? (
                  <li className="text-mist/75">{contact.serviceAvailability}</li>
                ) : null}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-[1.65] text-mist/85">
                Reach out with a question about any support area using our{" "}
                <Link
                  href="/contact"
                  className="text-paper underline decoration-lavender underline-offset-4 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                >
                  enquiry page
                </Link>
                .
              </p>
            )}
          </div>
        </div>

        {/* Bottom legal & educational strip */}
        <div className="mt-12 border-t border-paper/12 pt-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-mist/80">
              {footerNavigation.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-sm transition-colors hover:text-paper hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-xs text-mist/70">
              © {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
            </p>
          </div>

          <p className="mt-4 max-w-[92ch] text-xs leading-relaxed text-mist/65">
            {siteConfig.disclaimerShort}
          </p>
        </div>
      </Container>
    </footer>
  );
}
