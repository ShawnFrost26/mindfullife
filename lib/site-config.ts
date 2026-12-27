/**
 * Central site configuration and draft placeholder registry.
 *
 * Source of truth: README.md and docs/00–27.
 * Do NOT invent qualifications, registration numbers, addresses, phone numbers,
 * emails, fees, availability, booking URLs, social accounts, or testimonials.
 *
 * Launch checklist placeholders (keep exact tokens here for global search):
 * - [[DOCTOR_PUBLIC_NAME]]
 * - [[MEDICAL_REGISTRATION_NUMBER]]
 * - [[PUBLIC_EMAIL]]
 * - [[PUBLIC_PHONE]]
 * - [[BOOKING_URL]]
 * - [[SOCIAL_LINKS]]
 * - [[CONSULTATION_FEES_OR_ENQUIRY_POLICY]]
 * - [[SERVICE_AVAILABILITY]]
 * - [[PRIVACY_CONTACT]]
 */

export const siteConfig = {
  brandName: "Mindful Life",
  brandSubline: "with Dr Sumona",
  fullName: "Mindful Life with Dr Sumona",
  domain: "mindfullifewithdrsumona.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://mindfullifewithdrsumona.com",
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  demoMode: process.env.NEXT_PUBLIC_DEMO_MODE !== "false",
  showDraftArticles: process.env.NEXT_PUBLIC_SHOW_DRAFT_ARTICLES !== "false",

  tagline:
    "Calm, informed support and educational resources for individuals and families across India.",

  // Supplied verbatim from docs/00-project-brief.md & docs/06-page-about.md.
  // Pending client confirmation of exact certificate wording & display preferences.
  doctor: {
    publicName: "Dr Sumona Paul", // TODO: confirm [[DOCTOR_PUBLIC_NAME]]
    summary:
      "Dr Sumona Paul is an MBBS-qualified doctor with a Diploma in Anaesthesia, specialist experience in Critical Care, a Diploma in Clinical Psychology, and an MBA in Healthcare Administration.",
    qualifications: [
      "MBBS",
      "Diploma in Anaesthesia",
      "Specialist experience in Critical Care",
      "Diploma in Clinical Psychology",
      "MBA in Healthcare Administration",
    ],
    qualificationsNote:
      "Displayed exactly as supplied for draft review. Exact certificate wording and any applicable registration details must be confirmed by the client before launch.",
    registrationNumber: null as string | null, // TODO: [[MEDICAL_REGISTRATION_NUMBER]]
  },

  // Unpublished contact fields remain null until confirmed and approved by client.
  // Never render placeholder tokens as live mailto:/tel:/https: links.
  contact: {
    sessionPlatform: "Google Meet", // TODO: confirm Google Workspace tier, recording/AI-notes off & host-controls before launch
    publicEmail: null as string | null, // TODO: [[PUBLIC_EMAIL]]
    publicPhone: null as string | null, // TODO: [[PUBLIC_PHONE]]
    bookingUrl: null as string | null, // TODO: [[BOOKING_URL]]
    serviceAvailability: null as string | null, // TODO: [[SERVICE_AVAILABILITY]]
    feesOrPolicy: null as string | null, // TODO: [[CONSULTATION_FEES_OR_ENQUIRY_POLICY]]
    privacyContact: null as string | null, // TODO: [[PRIVACY_CONTACT]]
    socialLinks: [] as Array<{ label: string; href: string }>, // TODO: [[SOCIAL_LINKS]]
  },

  // Verified official India emergency & mental health support pathways (docs/16).
  // Re-verify before public launch.
  emergency: {
    immediate: {
      number: "112",
      href: "tel:112",
      label: "India Emergency Response (112)",
      description:
        "Call when there is immediate danger or an urgent emergency requiring response, or go to the nearest emergency department.",
    },
    teleManas: {
      number: "14416",
      href: "tel:14416",
      altNumber: "1-800-891-4416",
      altHref: "tel:18008914416",
      label: "Tele-MANAS (14416)",
      description:
        "Government of India tele-mental health support service. Not a substitute for emergency services when there is immediate danger.",
      website: "https://telemanas.mohfw.gov.in/",
    },
    footerWarning:
      "The website, enquiry form, articles and online wellness sessions are not emergency services. Messages may not be read immediately.",
  },

  disclaimerShort:
    "Shared for general education and wellness awareness. Visit our Disclaimer for full service information.",
} as const;
