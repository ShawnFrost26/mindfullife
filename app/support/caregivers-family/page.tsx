import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Caregiver & Family Support | Mindful Life with Dr Sumona",
  description:
    "Explore dementia caregiver education, emotional support and practical coping guidance for families supporting loved ones.",
  path: "/support/caregivers-family",
});

export default function CaregiversFamilyPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 3"
      title="Caregivers & Family Support"
      description="Placeholder for the Caregivers & Family Support page defined in docs/10-page-caregivers-family.md."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Support Areas", href: "/support" },
        { label: "Caregivers & Family Support" },
      ]}
      plannedSections={[
        "Dementia caregiver education & potential topics",
        "Support for families experiencing emotional distress",
        "Validating note for caregivers",
        "Referral & urgent-care guidance",
      ]}
    />
  );
}
