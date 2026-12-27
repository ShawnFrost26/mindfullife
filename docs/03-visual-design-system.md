# 03 — Visual Design System

## Creative direction

Build a refined, editorial wellness identity: calm, warm, credible, contemporary, and human. Avoid a generic hospital template, overly clinical blue gradients, stock-photo clichés, or a mystical/spiritual wellness aesthetic.

## Suggested palette

Use these as initial design tokens; validate contrast with a WCAG contrast checker before finalising.

| Token | Hex | Use |
|---|---:|---|
| `--ink` | `#253633` | Main headings and body text |
| `--forest` | `#3F5A50` | Primary buttons, links, accent panels |
| `--sage` | `#82958A` | Secondary accents, icon fills |
| `--mist` | `#E8EEE9` | Soft section backgrounds |
| `--ivory` | `#FAF8F3` | Main page background |
| `--paper` | `#FFFFFF` | Cards and content surfaces |
| `--clay` | `#C98E7D` | Small warm accent only |
| `--muted` | `#687873` | Secondary text |
| `--line` | `#DDE4DE` | Borders and dividers |

Use dark text on pale backgrounds. Do not use `--clay` for small body text unless contrast is verified.

## Typography

Suggested pair:

- Display/headings: `DM Serif Display` or `Lora`.
- Body/UI: `DM Sans` or `Inter`.

Use `next/font` where available; provide local/system fallbacks. Do not make the layout depend on remote font loading. Maintain a clear scale: 48–64px desktop hero, 36–44px mobile hero, 32–40px section heading desktop, 28–32px mobile, 16–18px body.

## Layout and spacing

- Max content width: 1160–1240px.
- Text measure: approximately 60–75 characters per line.
- 12-column desktop grid; 4-column mobile grid where useful.
- Section vertical spacing: 88–112px desktop, 56–72px mobile.
- Cards: 16–24px radius; subtle border; minimal shadow.
- Buttons: 48px minimum height; clear focus ring; 10–14px radius.

## Photography and illustration

Use authentic, warm, natural-light photography. Prioritise:

- thoughtful portrait of Dr Sumona (only with client-approved photo and consent);
- diverse Indian adults and families in everyday settings;
- a couple having a calm conversation;
- parent and child engaged in a shared activity;
- caregiver and older adult shown with dignity;
- professional taking a restorative pause in a realistic setting.

Avoid imagery that depicts distress theatrically, depicts a child as a problem, uses identifiable patients, or implies guaranteed outcomes. Do not create a fake doctor portrait or fake clinic interior. During the first draft, use clearly replaceable placeholder images or abstract editorial illustrations.

## Motion

Keep animation restrained: subtle fade/translate on scroll, short hover transitions, and gentle reveal of cards. Respect `prefers-reduced-motion`. No autoplay video, parallax-heavy content, endless carousels, or motion that delays access to content.

## Responsive behaviour

- Mobile-first; header collapses to a simple accessible menu.
- Service cards stack vertically on mobile.
- Keep CTA visible without covering content.
- Do not use horizontal scrolling for core information.
- Contact and emergency pathways must remain easy to find.
