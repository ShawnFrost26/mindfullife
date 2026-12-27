import { Phone } from "lucide-react";
import { Notice } from "@/components/notice";
import { RoutePlaceholder } from "@/components/route-placeholder";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Emergency Support & Referral | Mindful Life with Dr Sumona",
  description:
    "Urgent and emergency support pathways for India. This website is not an emergency service.",
  path: "/emergency-support",
});

export default function EmergencySupportPage() {
  const { immediate, teleManas } = siteConfig.emergency;

  return (
    <RoutePlaceholder
      phaseLabel="Phase 4"
      title="Emergency Support & Referral"
      description="If you or someone else may be in immediate danger, do not wait for a website response or an online session. Contact local emergency services or go to the nearest emergency department now."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Emergency Support" },
      ]}
      plannedSections={[
        "Full emergency referral guidance and scope boundaries (docs/16)",
        "Clear distinction between immediate emergency response (112) and Tele-MANAS (14416)",
        "Appropriate in-person referral pathways (without inventing partner names)",
      ]}
    >
      <div className="space-y-4">
        <Notice variant="urgent" title="Immediate emergency — India (112)">
          <p className="mb-3">{immediate.description}</p>
          <a
            href={immediate.href}
            className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-[#8C3728] px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-[#6D281C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <Phone aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
            <span>Call {immediate.number}</span>
          </a>
        </Notice>

        <Notice variant="info" title="Mental health support — Tele-MANAS (14416)">
          <p className="mb-3">{teleManas.description}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={teleManas.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-primary px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Phone aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
              <span>Call {teleManas.number}</span>
            </a>
            <a
              href={teleManas.altHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-line bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Phone aria-hidden="true" className="h-4 w-4 text-primary" strokeWidth={2} />
              <span>Call {teleManas.altNumber}</span>
            </a>
          </div>
        </Notice>
      </div>
    </RoutePlaceholder>
  );
}
