import { LegalPageLayout, type LegalSection } from "@/components/legal-page-layout";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Notice (Draft) | Mindful Life with Dr Sumona",
  description:
    "Draft privacy notice structure pending legal and client review before launch.",
  path: "/privacy",
  noIndex: true,
});

const sections: LegalSection[] = [
  {
    id: "who-is-responsible",
    title: "1. Who is responsible",
    content: (
      <p>
        Mindful Life with Dr Sumona will be responsible for personal information
        collected through this website once live collection is enabled.
      </p>
    ),
    pendingApproval:
      "Legal entity / operator name and a dedicated privacy contact channel for requests and questions.",
  },
  {
    id: "what-is-collected",
    title: "2. What information may be collected",
    content: (
      <>
        <p>
          When live enquiry handling is activated, the website is intended to
          collect only the minimal information a visitor chooses to provide in a
          general enquiry form, such as name, email address or phone number,
          preferred contact method/time, and broad area of interest.
        </p>
        <p>
          The public enquiry form is designed <strong>not</strong> to request
          diagnoses, detailed symptoms, medication details, or medical records.
          In the current draft preview, entered values are neither transmitted
          nor stored.
        </p>
      </>
    ),
  },
  {
    id: "why-collected",
    title: "3. Why information is collected",
    content: (
      <p>
        Information provided through a general enquiry is intended to be used
        only to respond to that enquiry and, where separately agreed, to
        communicate about the requested service. Any additional purpose must be
        explained clearly before collection.
      </p>
    ),
    pendingApproval:
      "Applicable lawful basis / consent wording aligned with the provisions of India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 in force on the launch date.",
  },
  {
    id: "sharing-providers",
    title: "4. Sharing and service providers",
    content: (
      <>
        <p>
          Online video sessions are planned to take place via{" "}
          <strong>Google Meet</strong>. When a session is arranged, your email
          address may be used to share a private session invitation.
        </p>
        <p>
          This draft intentionally avoids making blanket claims that information
          is &ldquo;never shared&rdquo; before actual hosting, email and form
          providers are chosen and documented.
        </p>
      </>
    ),
    pendingApproval:
      "Exact list of hosting, email and form-processing vendors, Google Workspace / Google Meet account settings (including recording, transcription and data-handling settings), hosting region, and applicable safeguards.",
  },
  {
    id: "retention-security",
    title: "5. Retention and security",
    content: (
      <p>
        No website or online transmission can promise absolute security. Once
        live data collection begins, reasonable administrative and technical
        safeguards, access controls and a defined retention schedule will be
        documented and maintained.
      </p>
    ),
    pendingApproval:
      "Specific retention and deletion period, access-control owners, backups and breach/incident-response contact.",
  },
  {
    id: "cookies-analytics",
    title: "6. Cookies and analytics",
    content: (
      <p>
        This draft website does <strong>not</strong> load analytics tools,
        advertising pixels, heatmaps, session replay, or cross-site trackers by
        default. Should any optional tracking or cookie-based tool be added in
        the future, this notice and any required consent controls will be
        updated prior to activation.
      </p>
    ),
  },
  {
    id: "children",
    title: "7. Children's information",
    content: (
      <p>
        The public enquiry form is intended for adults making general enquiries
        (including parents or guardians seeking information about parent-support
        services). Children should not submit personal information directly
        through the public website.
      </p>
    ),
    pendingApproval:
      "Parent/guardian verification, consent and safeguarding procedures for any service involving minors.",
  },
  {
    id: "updates",
    title: "8. Updates to this notice",
    content: (
      <p>
        A genuine effective date, revision history and process for communicating
        material updates will be published once this draft is reviewed and
        approved for live use.
      </p>
    ),
    pendingApproval: "Verified effective date and update/review schedule.",
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Notice (Draft)"
      description="Plain-language privacy notice structure pending client and legal review before any live personal data collection begins."
      breadcrumbLabel="Privacy Notice (Draft)"
      sections={sections}
      reviewItems={[
        "Confirm operator / legal entity identity and privacy contact channel.",
        "Document approved form processor, email provider, hosting region and retention period.",
        "Obtain privacy/legal review under DPDP Act, 2023 and Rules in force on launch date.",
        "Replace this draft banner and add a genuine effective date only after approval.",
      ]}
    />
  );
}
