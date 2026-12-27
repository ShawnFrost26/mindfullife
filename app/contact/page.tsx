import { Notice } from "@/components/notice";
import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact & Enquiries | Mindful Life with Dr Sumona",
  description:
    "Send a general enquiry about relationship, parenting, caregiver, workplace well-being or individual wellness support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 4"
      title="Contact & Enquiries"
      description="Placeholder for the preview-only Contact and Enquiry page defined in docs/15-page-contact-and-forms.md."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      plannedSections={[
        "Minimal preview-only enquiry form (no health history or sensitive free-text narrative)",
        "Accessible client-side validation with explicit 'Preview only — no message has been sent' confirmation",
        "Zero persistence in local storage, cookies, console logs, or third-party tools",
        "Unpublished contact details hidden or labelled pending client confirmation",
        "Prominent urgent-help notice linking to Emergency Support",
      ]}
    >
      <Notice variant="boundary" title="Not monitored for emergencies">
        <p>
          This website and its future enquiry form are not monitored for
          emergencies. If you or someone else is in immediate danger, please call{" "}
          <a
            href="tel:112"
            className="font-semibold text-primary underline underline-offset-4"
          >
            112
          </a>{" "}
          or visit the{" "}
          <a
            href="/emergency-support"
            className="font-semibold text-primary underline underline-offset-4"
          >
            Emergency Support
          </a>{" "}
          page.
        </p>
      </Notice>
    </RoutePlaceholder>
  );
}
