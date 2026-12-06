# AKPC Design System

Reference: KREE8 visual language (`https://kree8.studio/`), adapted to AKPC's own brand. Jarvis remains the content and section-structure reference. Do not import KREE8 colors, fonts, copy, or assets.

## Palette
| Role | Value |
|---|---|
| Viewport background | `#E8E8E8` |
| Paper / section surface | `#F5F3EC` |
| Deep ink / headings | `#17251F` |
| Secondary text | `#5D645F` |
| Faint text / icons | `#6F887B` |
| Divider | `rgba(23,37,31,0.14)` |
| AKPC green | `#5D8F68` |
| Dark green / primary button | `#4A7556` |
| Sage support | `#A8B9AD` |

Rules:
- One continuous paper surface across the homepage. No alternating dark section backgrounds.
- Dark backgrounds are allowed only inside photography or illustration artwork.
- Do not recolor machine photographs.
- No new colors or decorative gradients.

## Typography
Display: **Cabinet Grotesk** (Fontshare, ITF FFL) for the hero, page titles, section titles, `.jv-display`, and `.jv-heading`.
Body/UI: **General Sans** (Fontshare, ITF FFL) for body copy, card titles and descriptions, navigation, buttons, labels, and footer.
Technical: **Geist Mono** via `next/font/google` for `.jv-label`, footer copyright, and technical metadata.

Both Fontshare faces are self-hosted from the official variable WOFF2 files. Do not modify, subset, or convert them.

| Role | Size / weight / leading / tracking |
|---|---|
| Hero | 34px mobile, 38–52px desktop / Cabinet 600 / 1.10 mobile, 1.08 desktop / −0.03em mobile, −0.028em desktop |
| Page title | Cabinet 600 / 1.08 / −0.028em |
| Section display | 28–34px / Cabinet 600 / 1.12 / −0.022em |
| Large display | 32–44px / Cabinet 600 / 1.08 / −0.022em |
| Prominent description | 20–24px / General 500 / 1.60 / −0.015em |
| Card title | 19px / General 500 / 1.30 / −0.01em |
| Body | 16px desktop, 15px mobile / General 400 / 1.60 |
| Section label | 14px / General 500 / uppercase / 0.12em |
| Navigation | 16px / General 500 |
| Buttons | 15px / General 500 |

Do not use 700–800 weights for headings or labels. Keep headings at or below 600.

## Layout
- Sidebar: 300px ≥1440, 284px 1280–1439, 268px 1024–1279; hidden below 1024 with a 64px top bar.
- Panel: max 1100px, 10px side inset, 60px top inset, 30px radius.
- Container: max 924px including 32px side padding → 860px content.
- Reading column: 660px.
- Section padding: 56px mobile, 80px tablet, 112px desktop.
- Use 1px top dividers, not background changes.
- Cards: 24px radius. Media/illustration: 18px. Buttons/nav: pill.
- Do not force wide content into the 660px reading column.

## Surfaces and motion
- Cards: `rgba(255,255,255,0.55)` with a 1px line; no heavy card shadows.
- Panel: existing soft shadow only.
- Hover: 200ms ease-out, maximum 2px movement.
- Respect `prefers-reduced-motion`; avoid heavy entrance animation.

## Scenic closing
- One full-bleed image at the end of the homepage, inside the panel; 320px mobile, 380px tablet, 460px desktop.
- Wide muted landscape with a small distant vintage propeller plane, soft clouds, and a warm off-white sky. Do not imply aerospace manufacturing in the alt text or nearby copy.
- Top edge dissolves into paper via a baked fade plus `.scenic-image` mask (transparent 0% → opaque 12%). Bottom corners are clipped by the panel radius.
- No overlay text, parallax, or animation. Keep the plane small; crop must preserve it at 390px (`object-[58%_50%]`) and center it at lg.

## Footer
- Minimal global footer outside and below the rounded panel, on the viewport surface. Never place it inside the paper panel.
- One row at lg: AKPC mark + “Precision Components”, six essential links (Manufacturing, Software, Projects, Partner Network, About, Contact), copyright.
- Stacks on mobile; 1px top rule; no link columns or second navigation block.

## Components
- `Container` — centered 924px wrapper.
- `Button` — primary green pill; secondary paper; outline. The homepage secondary CTA is a dedicated horizontal pill with a translucent white body and a 36px AKPC-green circular arrow badge; keep the label on one line.
- `AnimatedSection` — reduced-motion-aware reveal.
- `SectionHeader` — eyebrow, display heading, 24px description.
- `TechnicalArt` — light blueprint SVGs; wrapper supplies paper grid/glow. Do not add SVG IDs or dark frame rectangles.
- `VideoPlayer` — paper shell, dark video, 24/18px radii, 52px controls.

## Content rules
- Preserve existing copy, routes, and business functionality unless a task approves a change.
- Do not invent capabilities, machine specifications, certifications, or capacity figures.
- The homepage intentionally omits industries; `/manufacturing/industries` is the single source. Keep removed sections off the homepage unless a new task approves them.
