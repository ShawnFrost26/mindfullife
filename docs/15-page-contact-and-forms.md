# 15 — Contact and Enquiry Page

## SEO

- **Title:** Contact & Enquiries | Mindful Life with Dr Sumona
- **Meta description:** Send a general enquiry about relationship, parenting, caregiver, workplace well-being or individual wellness support.

## Page copy

**Headline:** A first conversation can begin with a simple question.

**Intro:** Tell us which area of support you would like to know more about and how you would prefer to be contacted. You do not need to share detailed personal or health information at this stage.

## Draft form fields

Keep the form intentionally minimal:

- Name (required)
- Email address OR phone number (at least one required)
- Broad area of interest (single-select): Couples & Parenting / Child Development & Parent Support / Caregivers & Family Support / Workplace Stress & Burnout / Individual Wellness / Not sure yet
- Preferred contact method (Email / Phone / WhatsApp only if approved and configured)
- Preferred time to contact (optional, broad range only)
- Consent checkbox: “I have read the Privacy Notice and agree to be contacted about this enquiry.”

**Do not add:** diagnosis, detailed symptoms, medication, medical records, child's full name/date of birth, relationship-conflict narrative, employer name, or free-text “tell us everything” field.

## Form behaviour for the demo

- Build the visual form and client-side validation.
- Until a secure backend and privacy notice are approved, make the form explicitly non-submitting in production. In the client demo, show a clear “Preview only — no message has been sent” status after test submission.
- Never store submitted data in local storage, analytics, console logs, or third-party form tools in the draft.
- Do not use a generic mailto link that puts sensitive information into an unencrypted email body.
- Use a server-side endpoint only after the approved recipient, storage, retention, access controls and privacy notice are defined.

## Contact details block

- Email: `[[PUBLIC_EMAIL]]`
- Phone: `[[PUBLIC_PHONE]]`
- Booking: `[[BOOKING_URL]]` (omit if not available)
- Availability: `[[SERVICE_AVAILABILITY]]`

Do not render the placeholder values as clickable live contacts. Hide any field that the client does not wish to publish.

## Confirmation message (after a real, secure form integration)

“Thank you. Your enquiry has been received. This form is not monitored for emergencies. If you need urgent help, please visit the Emergency Support page or contact local emergency services.”

## Anti-spam and privacy

Use server-side validation, rate limiting, CSRF protection where applicable, and a privacy-respecting anti-spam strategy. Do not expose API keys or email provider secrets in client code. Do not enable tracking pixels or retargeting on enquiry pages without an approved privacy basis and notice.
