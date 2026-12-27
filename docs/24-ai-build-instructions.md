# 24 — Master Instructions for the AI Coding Agent

You are building the first client-presentable website draft for **Mindful Life with Dr Sumona** at `mindfullifewithdrsumona.com`.

## Read and obey

Read every Markdown file in `docs/` before implementation. Treat the docs as product requirements and content source. When two docs conflict, prioritise the safety/compliance guardrails in `20-clinical-safety-privacy-compliance.md`, then the specific page file, then this build brief. Do not use any profile or client data outside this folder.

## Goal

Create a polished, modern, mobile-first, multi-page website that a developer can demonstrate to the client. It must look finished enough to review, but it must not pretend that unprovided business details or unconfigured services are live.

## Brand direction

Warm editorial wellness design: calm ivory backgrounds, deep forest/ink text, subtle sage accents, restrained clay accents, editorial serif headings, clean sans-serif body, generous whitespace, natural imagery, and accessible controls. Do not use a generic hospital template or a mystical/wellness cliché.

## Required routes

Implement all routes listed in `04-site-map-and-user-flows.md`, including the legal and emergency pages. No dead ends.

## Required content

Use the exact page copy and content outlines from files `05` through `17`. You may polish grammar and layout but must not alter factual claims, add unsupported credentials, invent a clinic address, invent fees or schedules, or claim an outcome. Keep placeholders visibly marked in code/config or hide unpublished sections from public rendering. Never expose placeholder strings in a polished client demo without labelling them.

## Credentials

Use only this supplied profile statement: “Dr Sumona Paul is an MBBS-qualified doctor with a Diploma in Anaesthesia, specialist experience in Critical Care, a Diploma in Clinical Psychology, and an MBA in Healthcare Administration.”

Do not claim “Clinical Psychologist”, “Psychiatrist”, “licensed therapist”, or any other regulated title. No registration number is supplied. Add a TODO for verified medical registration details if medical consultations are part of launch scope.

## Technical requirements

- Next.js App Router + TypeScript + Tailwind.
- Server Components by default.
- Centralised content and navigation data.
- Responsive design and reusable components.
- SEO metadata on all indexable routes.
- Optimised images with local placeholders.
- Accessible navigation, focus states, forms and notices.
- `npm run build`, lint and typecheck must pass.
- Provide project setup instructions and `.env.example` without secrets.

## Forms and external services

The contact form is preview-only until a secure backend, processor, recipient, retention policy and privacy notice are approved. In demo mode it must state “Preview only — no message has been sent.” Do not transmit or persist any field values. Do not add analytics, chat widgets, booking providers, payments, WhatsApp automation, patient portals, or mailing lists unless explicitly configured and approved.

## Clinical and privacy safety

Follow `20-clinical-safety-privacy-compliance.md` and `16-emergency-and-referral.md` exactly. Make Emergency Support easy to find on every page. Avoid collecting health data. Keep emergency contacts visible and clickable. Make a prominent distinction between general support, psychoeducation, coaching, counselling and medical consultation.

## Imagery

Use replaceable local assets or tasteful abstract visuals. Never use AI-generated or stock images as if they were Dr Sumona or actual clients. Do not use identifiable patient images. Add TODO comments where approved photography is required.

## Final outputs

1. Complete working website code.
2. Updated project README.
3. `.env.example` containing variable names only.
4. QA summary stating routes tested, commands run and any unresolved TODOs.
5. A short client demo guide describing what is functional and what remains placeholder/disabled.

## Definition of done

- All required routes render.
- Each page uses the corresponding approved draft copy.
- Responsive header/footer work.
- Main navigation, service links and CTAs navigate correctly.
- Emergency Support page is available from every page.
- No fake booking, payment, social or form success.
- Form is explicitly preview-only.
- No invented claims, titles, addresses, contacts, testimonials or fees.
- Build, lint and typecheck pass, or any failure is reported honestly.
