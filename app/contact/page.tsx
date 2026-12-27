import { Clock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/container";
import { EmergencySupportLink } from "@/components/emergency-support-link";
import { EnquiryFormPreview } from "@/components/enquiry-form-preview";
import { Notice } from "@/components/notice";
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
  const { contact, emergency } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow="Contact & General Enquiries"
        title="A first conversation can begin with a simple question."
        description="Tell us which area of support you would like to know more about and how you would prefer to be contacted. You do not need to share detailed personal or health information at this stage."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        surface="ivory"
      />

      <section className="bg-ivory py-12 sm:py-18 lg:py-22">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Minimal Preview Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryFormPreview />
            </div>

            {/* Contact Details, Privacy Note & Urgent Help */}
            <aside className="space-y-6 lg:col-span-5">
              {/* Contact details block — zero invented details or raw live links */}
              <div className="rounded-[22px] border border-line bg-paper p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <Clock aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em]">
                    Contact Details
                  </h2>
                </div>

                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-muted-ink">Public email</dt>
                    <dd className="mt-0.5 font-medium text-ink">
                      {contact.publicEmail ? (
                        <a
                          href={`mailto:${contact.publicEmail}`}
                          className="text-primary underline underline-offset-4 hover:text-ink"
                        >
                          {contact.publicEmail}
                        </a>
                      ) : (
                        <span className="text-muted-ink">
                          To be confirmed before launch
                        </span>
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-muted-ink">Public phone</dt>
                    <dd className="mt-0.5 font-medium text-ink">
                      {contact.publicPhone ? (
                        <a
                          href={`tel:${contact.publicPhone}`}
                          className="text-primary underline underline-offset-4 hover:text-ink"
                        >
                          {contact.publicPhone}
                        </a>
                      ) : (
                        <span className="text-muted-ink">
                          To be confirmed before launch
                        </span>
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-muted-ink">Service availability</dt>
                    <dd className="mt-0.5 font-medium text-ink">
                      {contact.serviceAvailability ?? (
                        <span className="text-muted-ink">
                          To be confirmed before launch
                        </span>
                      )}
                    </dd>
                  </div>

                  {contact.bookingUrl ? (
                    <div>
                      <dt className="text-xs text-muted-ink">Appointments</dt>
                      <dd className="mt-0.5 font-medium text-ink">
                        <a
                          href={contact.bookingUrl}
                          className="text-primary underline underline-offset-4 hover:text-ink"
                        >
                          Approved booking link
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>

                <p className="mt-5 border-t border-line/80 pt-4 text-xs leading-relaxed text-muted-ink">
                  Booking links, fees, business hours and public contact
                  channels are intentionally omitted until approved by the
                  client.
                </p>
              </div>

              {/* Privacy by design reminder */}
              <div className="rounded-[22px] border border-line bg-mist/50 p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4" strokeWidth={1.85} />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em]">
                    Privacy &amp; Data Minimisation
                  </h2>
                </div>
                <p className="text-sm leading-[1.68] text-ink/90">
                  This form intentionally omits fields for diagnoses, detailed
                  symptoms, medications, medical records, employer names or a
                  child&apos;s personal details. Please wait until a secure,
                  approved enquiry channel is in place before sharing personal
                  information.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted-ink">
                  Read the{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-primary underline underline-offset-4 hover:text-ink"
                  >
                    Privacy Notice (draft)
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

              {/* Urgent help notice */}
              <Notice variant="urgent" title="Not monitored for emergencies">
                <p>
                  This website and its enquiry form are not monitored for
                  emergencies. If you or someone else is in immediate danger,
                  call{" "}
                  <a
                    href={emergency.immediate.href}
                    className="font-semibold underline underline-offset-4"
                  >
                    {emergency.immediate.number}
                  </a>{" "}
                  now or go to the nearest emergency department.{" "}
                  <EmergencySupportLink
                    variant="inline"
                    label="Emergency Support"
                    className="ml-0.5 text-[#6D281C] decoration-[#8C3728]"
                  />
                </p>
              </Notice>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
