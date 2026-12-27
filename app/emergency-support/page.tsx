import { Hospital } from "lucide-react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { EmergencyCard } from "@/components/emergency-card";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Emergency Support & Referral | Mindful Life with Dr Sumona",
  description:
    "Urgent and emergency support pathways for India. This website is not an emergency service.",
  path: "/emergency-support",
});

const referralTypes = [
  "Psychiatrist",
  "Clinical psychologist",
  "Paediatrician or developmental specialist",
  "Hospital emergency department",
  "Local mental health service",
  "Other appropriately qualified local provider",
];

export default function EmergencySupportPage() {
  const { immediate, teleManas, footerWarning } = siteConfig.emergency;

  return (
    <>
      <PageHero
        eyebrow="Urgent Help & Referral Pathways"
        title="Emergency Support"
        description="This website does not operate an emergency response service. Use the verified pathways below if you or someone else needs urgent medical or mental health assistance."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Emergency Support" },
        ]}
        surface="ivory"
      />

      {/* Immediate Danger Banner — Always Visible (never inside an accordion) */}
      <section className="border-b border-line/80 bg-paper py-10 sm:py-14">
        <Container className="space-y-8">
          <Notice
            variant="urgent"
            title="If you or someone else may be in immediate danger"
          >
            <p className="text-[0.98rem] leading-[1.7]">
              <strong>
                Do not wait for a website response or an online session.
              </strong>{" "}
              Contact local emergency services or go to the nearest emergency
              department now.
            </p>
          </Notice>

          {/* Clickable India Emergency Pathways */}
          <div className="grid gap-6 lg:grid-cols-2">
            <EmergencyCard
              tone="immediate"
              badge="Immediate Emergency — India"
              title="Integrated Emergency Response"
              number={immediate.number}
              href={immediate.href}
              description={
                <>
                  <p>{immediate.description}</p>
                  <p className="mt-3 flex items-start gap-2 text-sm text-ink/85">
                    <Hospital aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#8C3728]" />
                    <span>
                      Go directly to the nearest hospital emergency department
                      when immediate medical assessment is needed.
                    </span>
                  </p>
                </>
              }
              note="Official number should be re-verified before public launch."
            />

            <EmergencyCard
              tone="support"
              badge="Mental Health Support — India"
              title="Tele-MANAS"
              number={teleManas.number}
              href={teleManas.href}
              altNumber={teleManas.altNumber}
              altHref={teleManas.altHref}
              description={
                <>
                  <p>{teleManas.description}</p>
                  <p className="mt-3 text-sm text-muted-ink">
                    Government of India&apos;s tele-mental health support
                    service. Official website also lists{" "}
                    <strong className="font-medium text-ink">
                      {teleManas.altNumber}
                    </strong>
                    .
                  </p>
                </>
              }
              externalUrl={teleManas.website}
              externalLabel="Visit official Tele-MANAS website"
              note="Phone numbers and wording should be reviewed and verified before launch in case official services change."
            />
          </div>
        </Container>
      </section>

      {/* Referral Guidance */}
      <section className="border-b border-line/80 bg-ivory py-14 sm:py-20">
        <Container size="narrow">
          <SectionHeading
            eyebrow="Referral Guidance"
            title="When in-person or specialist care is needed"
            description="Online support may not be suitable where a person needs urgent risk assessment, physical examination, immediate safeguarding, crisis intervention, or specialist in-person evaluation."
          />

          <p className="mt-6 text-[0.98rem] leading-[1.7] text-ink/90">
            Depending on the concern, an appropriate referral may be needed to:
          </p>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {referralTypes.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-[14px] border border-line bg-paper px-4 py-3 text-sm font-medium text-ink"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-lavender"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs leading-relaxed text-muted-ink">
            Note: No named referral partner is published on this website until a
            working relationship and explicit permission to list them are
            confirmed by the client.
          </p>
        </Container>
      </section>

      {/* Clear non-emergency statement */}
      <section className="bg-mist/50 py-12 sm:py-16">
        <Container size="narrow" className="space-y-6">
          <Notice variant="boundary" title="This website is not an emergency service">
            <p>{footerWarning}</p>
          </Notice>

          <div className="flex flex-wrap gap-3">
            <Button href="/" variant="secondary">
              Return to Home
            </Button>
            <Button href="/how-online-support-works" variant="text">
              How Online Support Works
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
