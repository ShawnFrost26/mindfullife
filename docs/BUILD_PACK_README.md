# Mindful Life with Dr Sumona — Website Build Pack

**Project:** `mindfullifewithdrsumona.com`  
**Purpose:** Give an AI coding agent (for example, Antigravity) enough product, content, design, and engineering direction to create a polished first website draft for client review.

## What is in this pack

The `docs/` directory is the source of truth for the initial website build. It contains:

- project brief, audience definitions, brand voice, and information architecture;
- page-by-page website copy and page requirements;
- design tokens, components, interaction behaviour, and responsive guidance;
- technical implementation, accessibility, performance, and security requirements;
- clinical-content, privacy, qualification-display, and emergency-support safeguards;
- starter article ideas, social content, SEO metadata, and launch checklists.

## Important scope assumptions

1. Use **only the client information in this pack**. Do not import or infer any previous profile, qualifications, biography, registration, or clinic details.
2. The qualifications supplied are: **MBBS, Diploma in Anaesthesia, specialist experience in Critical Care, Diploma in Clinical Psychology, and MBA in Healthcare Administration.** Display them exactly as supplied until the client confirms their formal certificate wording and public display preference.
3. No medical registration number, RCI registration number, clinic address, phone, email, fees, availability, booking URL, or social account has been provided. Use clearly marked placeholders in the draft. Never invent any of them.
4. Do not call the doctor a **Clinical Psychologist**, **Psychiatrist**, or any other regulated/registered professional title unless the relevant qualification and current registration have been verified and the client approves that title. A diploma title alone must not be converted into a professional designation by the website.
5. The site is an **informational and enquiry website**, not an emergency service, diagnostic tool, patient portal, or automated counselling system.
6. Treat all health-related copy as a **draft for the client's clinical review** before public launch.

## Recommended way to use with an AI coding agent

1. Open the project repository in the coding agent.
2. Copy `docs/24-ai-build-instructions.md` into the agent's task context.
3. Ask the agent to read this entire `docs/` folder before coding and follow the files in numeric order.
4. Build a complete responsive front-end draft first, with local/mock content and no collection or transmission of real health data.
5. Run the checks in `docs/23-client-review-launch-checklist.md` and `docs/24-ai-build-instructions.md`.
6. Show the client the working draft. Do not connect a live appointment system, analytics, mailing list, or form backend until the client approves the provider, privacy notice, data flow, and content.

## Suggested first-draft stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Lucide icons
- Local typed content data or MDX for articles in the first version
- A small reusable component system; use semantic HTML and accessible interactions
- Deployment-ready configuration, but no production secrets or external service credentials in the repository

The technical specification in `docs/18-tech-implementation.md` explains the stack and alternatives.

## Draft placeholders to replace before launch

Search the project for `[[...]]` and replace every placeholder, including:

- `[[DOCTOR_PUBLIC_NAME]]`
- `[[MEDICAL_REGISTRATION_NUMBER]]`
- `[[PUBLIC_EMAIL]]`
- `[[PUBLIC_PHONE]]`
- `[[BOOKING_URL]]`
- `[[SOCIAL_LINKS]]`
- `[[CONSULTATION_FEES_OR_ENQUIRY_POLICY]]`
- `[[SERVICE_AVAILABILITY]]`
- `[[PRIVACY_CONTACT]]`

Some items are optional. If the client does not want to publish them, remove the related element rather than leaving a broken link or placeholder.

## Sources used for safety-sensitive implementation notes

These official references were checked while preparing the pack. They are starting points for professional/legal review, not a substitute for advice on the exact service model:

- Ministry of Health and Family Welfare, **Telemedicine Practice Guidelines** (25 March 2020): https://www.mohfw.gov.in/pdf/Telemedicine.pdf
- Rehabilitation Council of India, **Norms & Guidelines / Central Rehabilitation Register**: https://rehabcouncil.nic.in/norms-guidelines/
- Rehabilitation Council of India, **Clinical Psychology recognised course list**: https://rehabcouncil.nic.in/regular-mode/
- India Code, **Digital Personal Data Protection Act, 2023**: https://www.indiacode.nic.in/indiacode/handle/123456789/22037?view_type=browse
- Ministry of Electronics and Information Technology, **Digital Personal Data Protection Rules, 2025**: https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa
- Ministry of Health and Family Welfare, **Tele-MANAS**: https://telemanas.mohfw.gov.in/
- Government of India, **National Portal — Emergency Helpline 112**: https://www.india.gov.in/directory/helpline

The DPDP Act and Rules have staged commencement provisions. Confirm the provisions in force on the actual launch date and obtain a privacy review before activating collection of personal information.
