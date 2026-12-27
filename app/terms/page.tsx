import { LegalPageLayout, type LegalSection } from "@/components/legal-page-layout";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Website Terms (Draft) | Mindful Life with Dr Sumona",
  description:
    "Draft terms of use structure pending legal and client review before launch.",
  path: "/terms",
  noIndex: true,
});

const sections: LegalSection[] = [
  {
    id: "permitted-use",
    title: "1. Acceptance and permitted use",
    content: (
      <p>
        This draft outlines intended terms for visitors accessing Mindful Life
        with Dr Sumona for general information and enquiry purposes. Visitors
        agree to use the website lawfully and respectfully and not to attempt to
        disrupt its operation or misuse any form.
      </p>
    ),
    pendingApproval: "Operator legal identity and formal acceptance wording.",
  },
  {
    id: "educational-content",
    title: "2. Educational content — no substitute for individual care",
    content: (
      <p>
        Content on this website is provided for general educational and
        informational purposes. Reading articles, exploring service pages or
        submitting a general enquiry does not create a doctor–patient,
        counselling or professional client relationship.
      </p>
    ),
  },
  {
    id: "no-emergency",
    title: "3. No emergency service or guaranteed response time",
    content: (
      <p>
        This website and its enquiry form are not emergency services and are not
        monitored continuously. No guaranteed response time is promised. If you
        or someone else is in immediate danger, contact local emergency services
        (112 in India) or go to the nearest emergency department immediately.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "4. Intellectual property and permitted sharing",
    content: (
      <p>
        Website copy, structure and approved original resources belong to the
        website operator unless otherwise credited. Visitors may view and share
        links to public pages for personal, non-commercial educational use
        without altering meaning or disclaimers.
      </p>
    ),
    pendingApproval:
      "Exact copyright ownership details and commercial/redistribution permissions.",
  },
  {
    id: "third-party-links",
    title: "5. Third-party links and external services",
    content: (
      <p>
        Links to external official resources (such as government helplines or
        health guidance) are provided for convenience. Mindful Life does not
        control or accept responsibility for external websites, availability or
        privacy practices.
      </p>
    ),
  },
  {
    id: "accuracy-updates",
    title: "6. Accuracy and updates",
    content: (
      <p>
        While reasonable effort is made to keep educational information accurate
        and updated, website content may change as official guidance evolves.
        Unreviewed draft briefs and placeholder sections are clearly marked
        during development.
      </p>
    ),
  },
  {
    id: "legal-clauses-pending",
    title: "7. Clauses requiring formal legal drafting",
    content: (
      <p>
        The following clauses are intentionally <strong>omitted</strong> from
        this draft so that placeholder text is never mistaken for legal advice:
      </p>
    ),
    pendingApproval:
      "Limitation of liability, indemnity (if any), governing law, jurisdiction, operator contact details, and effective date—to be drafted and reviewed by qualified legal counsel.",
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Website Terms (Draft)"
      description="Plain-language Terms of Use structure pending legal and client review before publication."
      breadcrumbLabel="Website Terms (Draft)"
      sections={sections}
      reviewItems={[
        "Confirm operator legal entity name and official contact details.",
        "Have qualified legal counsel draft limitation of liability, governing law and jurisdiction clauses.",
        "Remove draft banners and publish an effective date only after sign-off.",
      ]}
    />
  );
}
