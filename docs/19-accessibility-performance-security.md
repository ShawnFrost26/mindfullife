# 19 — Accessibility, Performance and Security

## Accessibility target

Aim for WCAG 2.2 AA as the design and testing target. Accessibility is part of the build, not a final cosmetic pass.

- Semantic landmarks and logical heading order.
- Keyboard-operable navigation, menus, buttons and form fields.
- Visible focus styles.
- Form labels and error messages associated programmatically.
- Sufficient contrast; do not rely on colour alone.
- Meaningful alt text; decorative images use empty alt text.
- Captions/transcripts for any future video content.
- Reduced-motion support.
- Minimum touch target sizes appropriate for mobile.
- No autoplay media or inaccessible carousel controls.

## Performance targets

Aim for strong Core Web Vitals and a good Lighthouse score on representative mobile hardware. Treat targets as goals, not guaranteed claims.

- Optimise images and use responsive sizes.
- Avoid large hero videos.
- Use font subsets and limit font weights.
- Minimise third-party scripts.
- Load below-the-fold media lazily.
- Use server rendering/static generation where possible.
- Avoid layout shifts; reserve image dimensions.
- Use caching and compression appropriate to the hosting platform.

## Security basics

- HTTPS only in production.
- Keep dependencies patched.
- Use secure headers and a restrictive Content Security Policy where practical.
- Never expose API keys or SMTP credentials in browser code.
- Validate and sanitise all server-side inputs.
- Add rate limits and spam protection to real forms.
- Apply least-privilege access to admin/CMS accounts.
- Do not upload patient or client records to the public website repository.
- Establish backups and an incident-response owner before accepting real enquiries.

## Privacy-first tracking

Do not add analytics, ad pixels, heatmaps, session replay or cross-site trackers by default. If later required, obtain an appropriate privacy review, document the purpose, update the notice and consent controls where required, and avoid tracking sensitive pages or form content.
