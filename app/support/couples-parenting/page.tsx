import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Couples & Parenting Support | Mindful Life with Dr Sumona",
  description:
    "Explore pre-marital and post-marital counselling, relationship communication, conflict navigation and positive parenting guidance.",
  path: "/support/couples-parenting",
});

export default function CouplesParentingPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 3"
      title="Couples & Parenting"
      description="Placeholder for the Couples & Parenting page defined in docs/08-page-couples-parenting.md."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Support Areas", href: "/support" },
        { label: "Couples & Parenting" },
      ]}
      plannedSections={[
        "Pre-marital guidance & possible focus areas",
        "Post-marital support & non-guarantee boundaries",
        "Positive parenting and family well-being",
        "What a session may look like (5 steps)",
        "Safety note regarding abuse, coercion, or risk of harm",
      ]}
    />
  );
}
