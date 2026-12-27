import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About Dr Sumona Paul | Mindful Life",
  description:
    "Learn about Dr Sumona Paul's medical and healthcare background and the values behind Mindful Life.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 2"
      title="About Dr Sumona Paul"
      description="Placeholder for the About page defined in docs/06-page-about.md."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      plannedSections={[
        "Hero & platform overview",
        "Supplied professional profile (exact wording pending verification)",
        "Factual qualifications list (MBBS, Diploma in Anaesthesia, Specialist experience in Critical Care, Diploma in Clinical Psychology, MBA in Healthcare Administration)",
        "Core values: Respect, Clarity, Practicality, Responsibility",
        "Closing CTA to Explore Support",
      ]}
    />
  );
}
