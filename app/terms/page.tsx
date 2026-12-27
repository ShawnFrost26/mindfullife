import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Website Terms (Draft) | Mindful Life with Dr Sumona",
  description:
    "Draft terms of use structure pending legal and client review before launch.",
  path: "/terms",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 4"
      title="Website Terms (Draft)"
      description="Placeholder for the Terms of Use draft outlined in docs/27-legal-page-drafts.md. Pending legal review before launch."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Website Terms (Draft)" },
      ]}
      plannedSections={[
        "Acceptance and permitted use of educational website",
        "No substitute for individual care and no emergency service",
        "Intellectual property and third-party links",
        "Legal-review-dependent clauses omitted until confirmed",
      ]}
    />
  );
}
