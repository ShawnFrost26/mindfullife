import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Notice (Draft) | Mindful Life with Dr Sumona",
  description:
    "Draft privacy notice structure pending legal and client review before launch.",
  path: "/privacy",
  noIndex: true,
});

export default function PrivacyPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 4"
      title="Privacy Notice (Draft)"
      description="Placeholder for the plain-language Privacy Notice draft outlined in docs/27-legal-page-drafts.md. Pending legal and client review before launch."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Privacy Notice (Draft)" },
      ]}
      plannedSections={[
        "Data controller identity and approved privacy contact",
        "Minimal information collected via general enquiry form",
        "Purpose, sharing/service providers, retention, and security (only confirmed facts)",
        "Cookies/analytics disclosure (none enabled by default)",
        "Children's information notice",
      ]}
    />
  );
}
