import { RoutePlaceholder } from "@/components/route-placeholder";
import { ServiceCard } from "@/components/service-card";
import { createPageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";

export const metadata = createPageMetadata({
  title: "Support Areas | Mindful Life with Dr Sumona",
  description:
    "Explore support for couples, parents, caregivers, working professionals and individuals seeking emotional resilience and well-being.",
  path: "/support",
});

export default function SupportOverviewPage() {
  return (
    <RoutePlaceholder
      phaseLabel="Phase 3"
      title="Support Areas"
      description="Placeholder for the Support Areas overview defined in docs/07-page-support-overview.md."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Support Areas" }]}
      plannedSections={[
        "Hero & introductory framing",
        "Five support area cards linking to dedicated landing pages",
        "How to choose the right area without needing a diagnosis",
        "Service boundary note distinguishing counselling, coaching, psychoeducation and wellness education",
      ]}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((service) => (
          <ServiceCard
            key={service.slug}
            title={service.title}
            description={service.shortDescription}
            href={service.href}
            ctaLabel={service.ctaLabel}
            iconName={service.iconName}
          />
        ))}
      </div>
    </RoutePlaceholder>
  );
}
