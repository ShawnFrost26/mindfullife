# 22 — Components and Interaction Specification

## Global components

### Header
- Brand wordmark: “Mindful Life” with small “with Dr Sumona”.
- Desktop navigation with clear focus/hover states.
- Primary CTA: “Make an Enquiry”.
- Mobile menu button with accessible name, `aria-expanded`, focus management and escape-key support.
- Header should not become a large overlay that blocks content.

### Footer
- Short brand summary.
- Support links.
- Resource links.
- Contact placeholders only if approved.
- Privacy, Terms, Disclaimer and Emergency Support.
- Short “not an emergency service” note.

### Buttons
- Primary: forest background, white label.
- Secondary: transparent/light surface with visible border.
- Text link: underline or clear hover/focus indicator.
- All buttons have visible focus and disabled states.

### Service card
- Small icon or restrained illustration.
- Title, 1–2 sentence description, text link.
- Entire card may be clickable only if it remains keyboard accessible and has a clear accessible name.

### Article card
- Category, title, summary, approved publication date, “Read article”.
- No fake reading time or review attribution.

### Notice / safety banner
- Use for emergency and service-limit notices.
- Do not use an attention-grabbing red banner across every page; reserve stronger visual treatment for the Emergency Support page and genuinely urgent context.

## Page interactions

- Support cards navigate to their landing pages.
- Resource filters update the visible list and announce result count to assistive tech.
- Search field supports keyboard input and a no-results state.
- FAQ accordions, if used, must be keyboard accessible and not hide critical emergency information.
- Contact form validates fields and displays preview-only status until backend integration is enabled.

## No fake functionality

Do not create non-functional “Book appointment”, “Join webinar”, “Download guide”, “Subscribe”, or social buttons. Use a “Coming soon” label or hide the control until a working destination exists. Do not make a demo form appear to have sent a real enquiry.
