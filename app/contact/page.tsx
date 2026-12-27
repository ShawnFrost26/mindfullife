import { Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/container";
import { EnquiryFormPreview } from "@/components/enquiry-form-preview";
import { PageHero } from "@/components/page-hero";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Contact & Enquiries | Mindful Life with Dr Sumona",
  description:
    "Send a general enquiry about relationship, parenting, caregiver, workplace well-being or individual wellness support.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  const hasAnyContact =
    Boolean(contact.publicEmail) ||
    Boolean(contact.publicPhone) ||
    Boolean(contact.serviceAvailability) ||
    Boolean(contact.bookingUrl);

  return (
    <>
      <PageHero
        eyebrow="Contact & General Enquiries"
        title="A first conversation can begin with a simple question."
        description="Tell us which area of support you would like to explore and how you would prefer to be contacted."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        surface="ivory"
      />

      <section className="bg-ivory py-12 sm:py-18 lg:py-22">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Clean Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryFormPreview />
            </div>

            {/* Contact Details & Simple Enquiry Note */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-[22px] border border-line bg-paper p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <Mail aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em]">
                    Contact Details
                  </h2>
                </div>

                {hasAnyContact ? (
                  <dl className="mt-4 space-y-4 text-sm">
                    {contact.publicEmail ? (
                      <div>
                        <dt className="text-xs text-muted-ink">Email</dt>
                        <dd className="mt-0.5 font-medium text-ink">
                          <a
                            href={`mailto:${contact.publicEmail}`}
                            className="text-primary underline underline-offset-4 hover:text-ink"
                          >
                            {contact.publicEmail}
                          </a>
                        </dd>
                      </div>
                    ) : null}

                    {contact.publicPhone ? (
                      <div>
                        <dt className="text-xs text-muted-ink">Phone</dt>
                        <dd className="mt-0.5 font-medium text-ink">
                          <a
                            href={`tel:${contact.publicPhone}`}
                            className="text-primary underline underline-offset-4 hover:text-ink"
                          >
                            {contact.publicPhone}
                          </a>
                        </dd>
                      </div>
                    ) : null}

                    {contact.serviceAvailability ? (
                      <div>
                        <dt className="text-xs text-muted-ink">Availability</dt>
                        <dd className="mt-0.5 font-medium text-ink">
                          {contact.serviceAvailability}
                        </dd>
                      </div>
                    ) : null}

                    {contact.bookingUrl ? (
                      <div>
                        <dt className="text-xs text-muted-ink">Appointments</dt>
                        <dd className="mt-0.5 font-medium text-ink">
                          <a
                            href={contact.bookingUrl}
                            className="text-primary underline underline-offset-4 hover:text-ink"
                          >
                            Schedule an appointment
                          </a>
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                ) : (
                  <p className="mt-3 text-sm leading-[1.7] text-muted-ink">
                    Direct online enquiries open at launch. Explore our{" "}
                    <Link
                      href="/support"
                      className="font-medium text-primary underline underline-offset-4 hover:text-ink"
                    >
                      support areas
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/resources"
                      className="font-medium text-primary underline underline-offset-4 hover:text-ink"
                    >
                      upcoming guides
                    </Link>{" "}
                    in the meantime.
                  </p>
                )}
              </div>

              <div className="rounded-[22px] border border-line bg-mist/50 p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em]">
                    Simple, Respectful Enquiries
                  </h2>
                </div>
                <p className="text-sm leading-[1.68] text-ink/90">
                  We keep this first step light and easy—just your contact
                  preference and the area of support you would like to explore.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted-ink">
                  Read our{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-primary underline underline-offset-4 hover:text-ink"
                  >
                    Privacy Notice
                  </Link>{" "}
                  or learn{" "}
                  <Link
                    href="/how-online-support-works"
                    className="font-medium text-primary underline underline-offset-4 hover:text-ink"
                  >
                    how online support works
                  </Link>
                  .
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
