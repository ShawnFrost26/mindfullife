import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/services";

interface SupportServiceNavProps {
  currentSlug: string;
}

export function SupportServiceNav({ currentSlug }: SupportServiceNavProps) {
  const otherServices = services.filter((service) => service.slug !== currentSlug);

  return (
    <section
      aria-labelledby="other-support-heading"
      className="border-t border-line/80 bg-ivory py-14 sm:py-20"
    >
      <Container>
        <SectionHeading
          id="other-support-heading"
          eyebrow="Explore More"
          title="Other support areas"
          description="Life challenges often overlap. Explore another area if it feels closer to what you or your family are navigating."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {otherServices.map((service) => (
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
      </Container>
    </section>
  );
}
