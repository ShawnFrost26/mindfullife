# Mindful Life with Dr Sumona — Website

Modern, responsive, editorial wellness website draft built for **Dr Sumona Paul** (`mindfullifewithdrsumona.com`), grounded strictly in the documentation in [`docs/`](docs/INDEX.md).

> **Draft status:** This repository is a **client-presentable frontend draft**. Forms are preview-only (no data transmission or storage), editorial articles are clearly labelled draft briefs awaiting clinical review, legal pages are pending review, and all unprovided contact/registration details remain placeholders.

---

## Technology Stack

- **Framework:** Next.js `15.5` (App Router, Server Components by default)
- **Language:** TypeScript (strict mode + `noUncheckedIndexedAccess`)
- **Styling:** Tailwind CSS `v4` with semantic lavender design tokens in `app/globals.css`
- **Icons:** Lucide React
- **Typography:** Self-hosted Latin `.woff2` files loaded via `next/font/local` (**DM Serif Display** + **DM Sans**) with system fallbacks — zero runtime CDN dependency
- **Content:** Decoupled local TypeScript data modules (`content/articles/index.ts`, `lib/services.ts`) behind adapter layers for future CMS migration

Only 6 components use `"use client"` (desktop nav active state, dropdown menu, mobile drawer, FAQ accordion, resource search/filter browser, and preview-only enquiry form).

---

## Getting Started

### Prerequisites
- Node.js `18.18+` (tested on `v24.20.0`)
- npm (`npm.cmd` on Windows PowerShell if script execution policy blocks `npm.ps1`)

### Installation

```bash
npm install
# On Windows PowerShell where npm.ps1 is restricted:
npm.cmd install
```

### Environment Variables

Copy `.env.example` to `.env.local` if you need to override defaults (no secrets are required for the draft):

```bash
NEXT_PUBLIC_SITE_URL=https://mindfullifewithdrsumona.com
NEXT_PUBLIC_ALLOW_INDEXING=false
NEXT_PUBLIC_DEMO_MODE=true
NEXT_PUBLIC_SHOW_DRAFT_ARTICLES=true
```

### Local Development

```bash
npm run dev
# Open http://localhost:3000
```

### Verification Commands

```bash
npm run typecheck   # TypeScript type checking (tsc --noEmit)
npm run lint        # ESLint (eslint-config-next + TypeScript rules)
npm run build       # Production build (30 static / SSG routes)
npm run start       # Serve production build locally
```

---

## Deployment

The app deploys to any Next.js-compatible host (such as Vercel, Netlify, or a Node.js container):

1. Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` on **staging/preview** environments.
2. Only switch `NEXT_PUBLIC_ALLOW_INDEXING=true` after all client approvals in [`docs/23-client-review-launch-checklist.md`](docs/23-client-review-launch-checklist.md) are signed off.
3. Do **not** activate live form submission, email delivery, booking providers, payments, WhatsApp integration, newsletters, or analytics until the client approves the provider, data flow, retention schedule, and privacy notice.

Security headers (CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are configured in `next.config.ts`.

---

## Implemented Routes

| Route | Purpose | Indexing (Draft) |
|---|---|---|
| `/` | Homepage (editorial hero, trust strip, 5 support areas, approach, Dr Sumona intro, 3 diverse resource previews, enquiry CTA, emergency notice) | Controlled by env |
| `/about` | About Dr Sumona Paul (supplied profile, factual qualifications list, values, service philosophy) | Controlled by env |
| `/support` | All Support Areas overview (philosophy, 5 cards + audience guidance, how to choose, boundary distinctions) | Controlled by env |
| `/support/couples-parenting` | Pre-marital, post-marital, positive parenting & abuse/coercion safety note | Controlled by env |
| `/support/child-development` | Parent psychoeducation, inclusive language, non-diagnosis guardrail & referrals | Controlled by env |
| `/support/caregivers-family` | Dementia caregiver education, family distress & urgent medical-assessment notice | Controlled by env |
| `/support/workplace-wellbeing` | Workplace stress, boundaries, burnout note (ICD-11 review flagged) & clinical boundary | Controlled by env |
| `/support/individual-wellness` | Emotional resilience, routines & non-interchangeable service terms | Controlled by env |
| `/how-online-support-works` | 4-step process, 5 distinct service categories, prep, limitations & emergency warning | Controlled by env |
| `/resources` | Resources library (featured brief, accessible search, 5 category filters, live result count) | Controlled by env |
| `/resources/[slug]` | 10 SSG editorial draft outlines from `docs/25-article-starters.md` | `noindex` until Published |
| `/contact` | Minimal preview-only enquiry form (zero transmission/storage/logging) & pending contact block | Controlled by env |
| `/emergency-support` | Always-visible immediate danger warning, clickable `112`, Tele-MANAS `14416` / `1-800-891-4416` | Controlled by env |
| `/privacy` | Plain-language Privacy Notice draft (DPDP-aware) | `noindex` until approved |
| `/terms` | Website Terms draft (omits counsel-drafted legal clauses) | `noindex` until approved |
| `/disclaimer` | Health & Service Disclaimer draft | `noindex` until approved |
| `/robots.txt` | Environment-aware robots policy (`Disallow: /` while indexing is false) | Technical |
| `/sitemap.xml` | Canonical sitemap excluding `noindex` draft articles | Technical |

---

## Content Management Approach

- **Articles:** Stored separately from React components in `content/articles/index.ts` and exposed through the adapter layer in `lib/articles.ts`. Reading time is computed strictly from real `body` text (`calculateReadingTimeMinutes` returns `null` for draft outlines). To adopt a headless CMS (e.g., Sanity or Storyblok) later, replace only the loader inside `lib/articles.ts`.
- **Services:** Centralised in `lib/services.ts`.
- **Navigation:** Centralised in `lib/navigation.ts`.
- **Site config & credentials:** Centralised in `lib/site-config.ts`.

---

## Placeholders & Approvals Required Before Launch

Search the codebase for `[[` (specifically inside `lib/site-config.ts` comments) and `TODO` markers. Required confirmations before public launch:

- `[[DOCTOR_PUBLIC_NAME]]` — Confirm formal public name spelling
- `[[MEDICAL_REGISTRATION_NUMBER]]` — Medical council & registration number (if medical consultations are offered)
- `[[PUBLIC_EMAIL]]` / `[[PUBLIC_PHONE]]` — Official public enquiry contact details
- `[[BOOKING_URL]]` — External booking destination (omit until approved)
- `[[SOCIAL_LINKS]]` — Approved social accounts (omit until approved)
- `[[CONSULTATION_FEES_OR_ENQUIRY_POLICY]]` — Fees, session duration, cancellation policy
- `[[SERVICE_AVAILABILITY]]` — Days, hours, timezone, and geographic availability
- `[[PRIVACY_CONTACT]]` — Contact channel for privacy/DPDP requests
- **Photography:** Approved portrait of Dr Sumona Paul and natural-light editorial photos for hero, approach, and the 5 support areas (`public/images/`)
- **Clinical & editorial review:** Exact certificate wording, approved public designation, service category for each offering, WHO ICD-11 burnout reference (`docs/11`), verified authoritative article citations, and approval of all 10 draft articles
- **Legal review:** Privacy Notice, Website Terms (including liability, governing law & jurisdiction), Disclaimer, hosting/processor inventory, data retention schedule, and minors/safeguarding protocol
- **Helpline verification:** Re-verify `112`, Tele-MANAS `14416`, and `1-800-891-4416` on the actual launch date

---

## Documentation

The original Website Build Pack README is preserved at [`docs/BUILD_PACK_README.md`](docs/BUILD_PACK_README.md). See [`docs/INDEX.md`](docs/INDEX.md) for the full specification.
