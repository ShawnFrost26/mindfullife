import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Health & Service Disclaimer (Draft) | Mindful Life with Dr Sumona",
  description:
    "Draft health and service disclaimer outlining educational intent, service boundaries and emergency limitations.",
  path: "/disclaimer",
  noIndex: true,
});

export default function DisclaimerPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 4"
      title="Health & Service Disclaimer (Draft)"
      description="Placeholder for the Disclaimer draft outlined in docs/27-legal-page-drafts.md. Pending client and legal review before launch."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Disclaimer (Draft)" },
      ]}
      plannedSections={[
        "General educational and informational purpose only",
        "Clear distinction between coaching, psychoeducation, counselling, wellness education, and medical consultation",
        "Limitations of online support and non-emergency notice (112 / 14416)",
      ]}
    />
  );
}
