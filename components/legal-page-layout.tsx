import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { EmergencySupportLink } from "@/components/emergency-support-link";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
  pendingApproval?: string;
}

interface LegalPageLayoutProps {
  title: string;
  description: string;
  breadcrumbLabel: string;
  sections: LegalSection[];
  reviewItems?: string[];
}

/**
 * Shared layout for draft legal & service notice pages (docs/27).
 * Clearly flags draft status and omits unverifiable lawyer-reviewed boilerplate.
 */
export function LegalPageLayout({
  title,
  description,
  breadcrumbLabel,
  sections,
  reviewItems,
}: LegalPageLayoutProps) {
  return (
    <>
      <PageHero
        eyebrow="Draft Legal Notice — Pending Review"
        title={title}
        description={description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: breadcrumbLabel },
        ]}
        surface="ivory"
      />

      <section className="bg-paper py-12 sm:py-18 lg:py-22">
        <Container>
          <Notice
            variant="draft"
            title="Plain-language starting draft — not legal advice"
            className="mb-10"
          >
            <p>
              This page is a structured starting draft prepared for client and
              legal review before launch. It must <strong>not</strong> be
              treated as lawyer-reviewed policy text. Unconfirmed company
              details, retention periods, hosting processors, governing law and
              effective dates have been intentionally omitted.
            </p>
          </Notice>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* On-page section links */}
            <aside className="lg:col-span-4">
              <div className="rounded-[20px] border border-line bg-ivory p-5 lg:sticky lg:top-24">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  On this page
                </h2>
                <nav aria-label="Page sections" className="mt-3">
                  <ul className="space-y-2 text-sm">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="rounded-sm text-muted-ink transition-colors hover:text-primary hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-6 border-t border-line/80 pt-4 text-xs leading-relaxed text-muted-ink">
                  <p className="font-semibold text-ink">Related draft notices</p>
                  <ul className="mt-2 space-y-1.5">
                    <li>
                      <Link href="/privacy" className="text-primary underline-offset-4 hover:underline">
                        Privacy Notice (Draft)
                      </Link>
                    </li>
                    <li>
                      <Link href="/terms" className="text-primary underline-offset-4 hover:underline">
                        Website Terms (Draft)
                      </Link>
                    </li>
                    <li>
                      <Link href="/disclaimer" className="text-primary underline-offset-4 hover:underline">
                        Health &amp; Service Disclaimer (Draft)
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>

            {/* Draft sections */}
            <div className="space-y-8 lg:col-span-8">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 border-b border-line/80 pb-8 last:border-b-0"
                >
                  <h2 className="font-display text-[1.5rem] leading-snug text-ink sm:text-[1.7rem]">
                    {section.title}
                  </h2>
                  <div className="mt-3.5 max-w-[68ch] space-y-3.5 text-[0.98rem] leading-[1.75] text-ink/90">
                    {section.content}
                  </div>
                  {section.pendingApproval ? (
                    <p className="mt-4 rounded-[12px] border border-mauve/45 bg-[#F9F2F6] px-4 py-2.5 text-xs leading-relaxed text-[#6E3B56]">
                      <strong className="font-semibold">Requires client/legal confirmation:</strong>{" "}
                      {section.pendingApproval}
                    </p>
                  ) : null}
                </section>
              ))}

              {reviewItems && reviewItems.length > 0 ? (
                <Notice variant="info" title="Checklist before publishing this page">
                  <ul className="list-disc space-y-1.5 pl-4 text-sm">
                    {reviewItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Notice>
              ) : null}

              <div className="rounded-[18px] border border-line bg-mist/50 p-5 text-sm leading-relaxed text-muted-ink">
                This website is not an emergency service. If you or someone else
                is in immediate danger, call{" "}
                <a href="tel:112" className="font-semibold text-primary underline underline-offset-4">
                  112
                </a>{" "}
                or visit{" "}
                <EmergencySupportLink
                  variant="inline"
                  label="Emergency Support"
                  className="ml-0.5"
                />
                .
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
