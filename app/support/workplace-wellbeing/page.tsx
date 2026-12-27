import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Workplace Stress & Burnout Support | Mindful Life",
  description:
    "Explore practical support for workplace stress, emotional exhaustion, recovery, resilience and healthier work-life integration.",
  path: "/support/workplace-wellbeing",
});

export default function WorkplaceWellbeingPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 3"
      title="Professional Stress & Burnout"
      description="Placeholder for the Professional Stress & Burnout page defined in docs/11-page-workplace-wellbeing.md."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Support Areas", href: "/support" },
        { label: "Professional Stress & Burnout" },
      ]}
      plannedSections={[
        "Common workplace stress areas to explore",
        "Practical session focus areas",
        "Understanding burnout (WHO ICD-11 note pending clinical review)",
        "When clinical assessment may be appropriate",
      ]}
    />
  );
}
