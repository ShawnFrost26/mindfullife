import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Individual Wellness & Emotional Resilience | Mindful Life",
  description:
    "Explore individual wellness sessions focused on coping skills, emotional resilience and healthy lifestyle integration.",
  path: "/support/individual-wellness",
});

export default function IndividualWellnessPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 3"
      title="Individual Wellness"
      description="Placeholder for the Individual Wellness page defined in docs/12-page-individual-wellness.md."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Support Areas", href: "/support" },
        { label: "Individual Wellness" },
      ]}
      plannedSections={[
        "Possible focus areas for resilience & everyday coping",
        "Clear service description distinguishing counselling, coaching, psychoeducation and wellness education",
        "Non-coercive enquiry CTA",
      ]}
    />
  );
}
