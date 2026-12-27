import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Child Development & Parent Support | Mindful Life",
  description:
    "Parent guidance and psychoeducation for families navigating ADHD, autism, developmental differences, behavioural and emotional concerns.",
  path: "/support/child-development",
});

export default function ChildDevelopmentPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 3"
      title="Child Development & Parent Support"
      description="Placeholder for the Child Development & Parent Support page defined in docs/09-page-child-development.md."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Support Areas", href: "/support" },
        { label: "Child Development & Parent Support" },
      ]}
      plannedSections={[
        "Areas of parent support & strengths-based framing",
        "Clear distinction: what this service is and is not",
        "When a multidisciplinary specialist referral may be needed",
        "Inclusive language & child-privacy guidance",
      ]}
    />
  );
}
