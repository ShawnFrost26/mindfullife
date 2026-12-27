import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "How Online Support Works | Mindful Life",
  description:
    "Understand the enquiry process, online session expectations, suitability, privacy and limitations before getting started.",
  path: "/how-online-support-works",
});

export default function HowOnlineSupportWorksPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 3"
      title="How Online Support Works"
      description="Placeholder for the How Online Support Works page defined in docs/13-how-online-support-works.md."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "How Online Support Works" },
      ]}
      plannedSections={[
        "Four-step enquiry, clarification, suitability, and next-steps process",
        "Online session preparation and privacy considerations",
        "Clear limitations of remote sessions",
        "Emergency support notice (112 / Tele-MANAS 14416)",
      ]}
    />
  );
}
