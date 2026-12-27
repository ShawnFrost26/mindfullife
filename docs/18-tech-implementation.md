# 18 — Technical Implementation Specification

## Recommended stack

- **Framework:** Next.js App Router (current stable release at project start), TypeScript.
- **Styling:** Tailwind CSS with documented design tokens from `docs/03-visual-design-system.md`.
- **Icons:** Lucide React.
- **UI:** Reusable custom components; shadcn/ui may be used selectively if it improves accessibility and consistency. Do not import a large component system unnecessarily.
- **Content for first draft:** Typed local data and MDX or Markdown files. Keep articles separate from components so a CMS can be introduced later.
- **Forms:** UI-only preview until secure form processing is approved.
- **Deployment:** Vercel or another compatible production platform; hosting choice to be decided by the developer/client. Do not hardcode a vendor assumption.

## Architecture

Use a simple maintainable structure such as:

```text
app/
  layout.tsx
  page.tsx
  about/page.tsx
  support/page.tsx
  support/couples-parenting/page.tsx
  support/child-development/page.tsx
  support/caregivers-family/page.tsx
  support/workplace-wellbeing/page.tsx
  support/individual-wellness/page.tsx
  how-online-support-works/page.tsx
  resources/page.tsx
  resources/[slug]/page.tsx
  contact/page.tsx
  emergency-support/page.tsx
  privacy/page.tsx
  terms/page.tsx
  disclaimer/page.tsx
components/
  site-header.tsx
  site-footer.tsx
  mobile-menu.tsx
  button.tsx
  section-heading.tsx
  service-card.tsx
  article-card.tsx
  cta-band.tsx
  notice.tsx
  enquiry-form-preview.tsx
content/
  articles/
lib/
  site-config.ts
  navigation.ts
  services.ts
  articles.ts
  metadata.ts
public/
  images/
  icons/
```

## Engineering principles

- Server Components by default; use Client Components only for meaningful interactions.
- Use typed content models and centralise site configuration.
- Use semantic HTML; avoid clickable `div` elements.
- Use Next Image for optimised imagery.
- Use a single consistent header/footer across routes.
- Keep components small and composable.
- No unnecessary dependencies, animation packages or state libraries.
- Use environment variables for secrets; include `.env.example` with names only and no real credentials.
- Provide a `README.md` in the generated app with setup, run, lint, test and build instructions.

## Content model examples

A `Service` should contain: `slug`, `title`, `shortDescription`, `intro`, `whatItMayCover[]`, `whatItIsNot[]`, `referralNote`, `ctaLabel`, `seoTitle`, `seoDescription`.

An `Article` should contain: `slug`, `title`, `summary`, `pillar`, `body`, `authorName`, `reviewStatus`, `reviewedBy`, `reviewedAt`, `publishedAt`, `updatedAt`, `references[]`, `disclaimer`.

Only show `reviewedBy` and `reviewedAt` when the client has actually reviewed and approved the material.

## CMS direction

For the client-facing draft, local Markdown/MDX is acceptable. Design a content adapter so a headless CMS (for example, Sanity, Storyblok or another approved platform) can be added later without rewriting page components. Do not create a CMS account or add paid service assumptions. Decide on a CMS only after discussing who will publish, editorial approvals, cost, data location and access control.

## Integrations to defer

Do not activate until separately approved:

- appointment booking provider;
- payment gateway;
- WhatsApp automation;
- mailing list / newsletter provider;
- analytics, pixels or session replay;
- patient portal or document upload;
- external form processor;
- chat or AI assistant.

## Required scripts

Provide at least:

- `dev`
- `build`
- `start`
- `lint`
- `typecheck`

Add automated tests for navigation, form validation behaviour, metadata and key page rendering where practical.
