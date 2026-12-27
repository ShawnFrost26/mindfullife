import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { CTASection } from "@/components/cta-section";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { draftArticles } from "@/lib/articles";
import { createPageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";

export const metadata = createPageMetadata({
  title: "Phase 1 Foundation & Design System | Mindful Life with Dr Sumona",
  description:
    "Temporary Phase 1 preview of the Mindful Life with Dr Sumona design system, typography, colour palette, navigation shell, and reusable components.",
  path: "/",
});

const colorTokens = [
  { name: "Deep Plum Ink", token: "--ink", hex: "#2E263D", swatch: "bg-ink", usage: "Main headings & body text (13.6:1 on Ivory)" },
  { name: "Deep Lavender", token: "--primary", hex: "#5B4B75", swatch: "bg-primary", usage: "Primary buttons, links, accents (7.8:1 w/ white)" },
  { name: "Dusty Lavender", token: "--lavender", hex: "#9686B0", swatch: "bg-lavender", usage: "Decorative accents, icons & hover borders" },
  { name: "Lavender Mist", token: "--mist", hex: "#EFEBF5", swatch: "bg-mist", usage: "Soft lilac section backgrounds" },
  { name: "Lavender Ivory", token: "--ivory", hex: "#FAF8FC", swatch: "bg-ivory", usage: "Airy main page background" },
  { name: "Paper", token: "--paper", hex: "#FFFFFF", swatch: "bg-paper", usage: "Cards & content surfaces" },
  { name: "Dusty Mauve", token: "--mauve", hex: "#C399AE", swatch: "bg-mauve", usage: "Small warm accent only (5.8:1 on Ink)" },
  { name: "Muted Plum", token: "--muted", hex: "#6E6480", swatch: "bg-muted", usage: "Secondary text (5.2:1 on Ivory, 4.7:1 on Mist)" },
  { name: "Muted Ink (AAA)", token: "--muted-ink", hex: "#5B516D", swatch: "bg-muted-ink", usage: "Crisp secondary copy (7.0:1 on Ivory, 6.3:1 on Mist)" },
  { name: "Lavender Border", token: "--line", hex: "#E0D9EA", swatch: "bg-line", usage: "Subtle borders & dividers" },
];

const plannedRoutes = [
  { label: "Home (Phase 2)", href: "/" },
  { label: "About Dr Sumona (Phase 2)", href: "/about" },
  { label: "Support Areas Overview (Phase 3)", href: "/support" },
  { label: "Couples & Parenting (Phase 3)", href: "/support/couples-parenting" },
  { label: "Child Development & Parent Support (Phase 3)", href: "/support/child-development" },
  { label: "Caregivers & Family Support (Phase 3)", href: "/support/caregivers-family" },
  { label: "Professional Stress & Burnout (Phase 3)", href: "/support/workplace-wellbeing" },
  { label: "Individual Wellness (Phase 3)", href: "/support/individual-wellness" },
  { label: "How Online Support Works (Phase 3)", href: "/how-online-support-works" },
  { label: "Resources Library (Phase 4)", href: "/resources" },
  { label: "Sample Article Draft Brief (Phase 4)", href: "/resources/conversations-to-have-before-marriage" },
  { label: "Contact & Enquiry Preview (Phase 4)", href: "/contact" },
  { label: "Emergency Support (Phase 4)", href: "/emergency-support" },
  { label: "Privacy Notice Draft (Phase 4)", href: "/privacy" },
  { label: "Website Terms Draft (Phase 4)", href: "/terms" },
  { label: "Disclaimer Draft (Phase 4)", href: "/disclaimer" },
];

/**
 * TEMPORARY Phase 1 Foundation & Design System Preview.
 * The actual Homepage (docs/05-page-home.md) will replace this page in Phase 2.
 */
export default function FoundationPreviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Phase 1 — Design System Preview"
        title="Mindful Life with Dr Sumona — Foundation & UI Kit"
        description="This temporary landing page previews the colour palette, editorial typography, spacing rhythm, global navigation, footer, and reusable components before Phase 2 builds the actual homepage."
        breadcrumbs={[{ label: "Home (Phase 1 Preview)" }]}
        actions={
          <>
            <Button href="/support" variant="primary" size="lg">
              Inspect Placeholder Routes
            </Button>
            <Button href="/emergency-support" variant="secondary" size="lg">
              Check Emergency Support
            </Button>
          </>
        }
        microcopy="Next.js App Router · TypeScript · Tailwind CSS v4 · Lucide React"
      />

      {/* Colour Palette */}
      <section className="py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Design Tokens"
            title="Lavender colour palette"
            description="Refined, calm lavender palette with deep plum-slate typography. Every text pairing meets WCAG 2.2 AA contrast (and most meet AAA) across Ivory, Mist, and Paper."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {colorTokens.map((item) => (
              <div
                key={item.token}
                className="overflow-hidden rounded-[16px] border border-line bg-paper"
              >
                <div className={`h-20 w-full border-b border-line/60 ${item.swatch}`} />
                <div className="p-4">
                  <p className="font-medium text-ink">{item.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted-ink">
                    {item.hex} · {item.token}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-ink">
                    {item.usage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Typography & Buttons */}
      <section className="border-y border-line/80 bg-mist/45 py-14 sm:py-20 lg:py-24">
        <Container className="space-y-14">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Typography"
                title="DM Serif Display paired with DM Sans"
                description="Editorial display headings with calm, legible body copy constrained to approximately 60–75 characters per line for comfortable reading on mobile and desktop."
              />
              <div className="mt-6 space-y-3 rounded-[20px] border border-line bg-paper p-6">
                <p className="font-display text-3xl text-ink sm:text-4xl">
                  Calm, grounded, human-centred design.
                </p>
                <p className="max-w-[65ch] text-base leading-[1.7] text-muted-ink">
                  Body copy sample (16px / 1.7 line height): Short paragraphs,
                  descriptive headings, and plain English help visitors understand
                  available support without judgement or overwhelm.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Controls"
                title="Button variants"
                as="h3"
                description="48px minimum touch target height, 12px radius, subtle transitions, and visible focus rings."
              />
              <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[20px] border border-line bg-paper p-6">
                <Button variant="primary">Primary Action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="text">Text link</Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
            </div>
          </div>

          {/* Notices */}
          <div className="space-y-4">
            <SectionHeading eyebrow="Callouts" title="Notice component variants" as="h3" />
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Notice variant="info" title="Informational notice">
                <p>General context, process expectations, or helpful guidance.</p>
              </Notice>
              <Notice variant="boundary" title="Service boundary notice">
                <p>
                  Clearly distinguishes psychoeducation, coaching, counselling, and
                  medical consultation.
                </p>
              </Notice>
              <Notice variant="draft" title="Draft / review status">
                <p>
                  Used for editorial outlines and placeholder pages pending client
                  review before launch.
                </p>
              </Notice>
              <Notice variant="urgent" title="Urgent / emergency context">
                <p>
                  Reserved for the Emergency Support page and genuinely urgent
                  safety notes — never used as a loud banner on every page.
                </p>
              </Notice>
            </div>
          </div>
        </Container>
      </section>

      {/* Service Cards Preview */}
      <section className="py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Component Preview"
            title="ServiceCard (3 of 5 shown)"
            description="Wired to typed service definitions in lib/services.ts and routed to functional Phase 3 placeholders."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service) => (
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

      {/* Article Cards Preview */}
      <section className="border-t border-line/80 bg-mist/35 py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Component Preview"
            title="ArticleCard (draft editorial briefs)"
            description="All starter briefs from docs/25 remain honestly labelled as awaiting clinical review — no fake reading times, dates, or reviewer names."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {draftArticles.map((article) => (
              <ArticleCard
                key={article.slug}
                title={article.title}
                summary={article.summary}
                pillar={article.pillar}
                href={`/resources/${article.slug}`}
                reviewStatus={article.reviewStatus}
                publishedAt={article.publishedAt}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Route Directory */}
      <section className="border-t border-line/80 py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Architecture Verification"
            title="All documented routes scaffolded"
            description="Every route from docs/04-site-map-and-user-flows.md resolves to a working placeholder page with consistent header, footer, breadcrumbs, and emergency pathway."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {plannedRoutes.map((route) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  className="block rounded-[14px] border border-line bg-paper px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-lavender/75 hover:bg-mist/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {route.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection
        eyebrow="Component Preview"
        title="CTASection component ready for Phases 2–4"
        description="Non-coercive call-to-action band supporting ivory, mist, and deep lavender surface tones."
        primaryAction={{ label: "Make an Enquiry", href: "/contact" }}
        secondaryAction={{ label: "Explore Support", href: "/support" }}
        note="This website is not an emergency service. For urgent help, visit the Emergency Support page."
        tone="mist"
      />
    </>
  );
}
