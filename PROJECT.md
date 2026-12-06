# AK Precision Components Website

## Purpose
Marketing and capability website for AK Precision Components, a precision manufacturing business. The site presents manufacturing services, software, projects, industries, quality, and contact information.

## Stack
- Next.js 16.2.11, App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- @heroicons/react
- Cabinet Grotesk + General Sans self-hosted via `next/font/local`; Geist Mono via `next/font/google`
- Vercel production deployment

## Architecture
- `src/app/` — routes and page composition
- `src/components/` — feature components, layout, UI primitives, illustrations
- `src/data/` — page and homepage content
- `public/images/` — project and manufacturing imagery
- `src/app/globals.css` — design tokens, shared classes, base styles

The root layout provides the desktop sidebar, the rounded paper panel, the inner scroll container, and the global footer. The footer sits outside and below the rounded panel on the viewport surface.

## Main routes
`/`, `/about`, `/careers`, `/contact`, `/manufacturing` (plus CNC turning, gallery, industries, machines, materials, quality, VMC), `/partner-network`, `/projects`, `/smart-factory`, `/software` (plus AI inspection, custom development, factory ERP, inventory, job cards, machine monitoring, production management, quality control).

## Commands
```sh
npm run dev
npm run build
npm run start
npm run lint
```

## Current state
- `main` includes the compact homepage with restored Precision in Motion video, scenic closing, and the Circular Arrow Pill CTA; the typography migration is uncommitted pending release.
- The compact homepage was merged at `9613f25` and deployed to Vercel production.
- Homepage: Hero → Precision in Motion video → Component families → Process → contact CTA → scenic closing, with a one-row footer below the panel.
- The secondary “Explore Manufacturing” CTA is a dedicated horizontal pill: 48px high, translucent white body, dark-green one-line label, and a 36px AKPC-green circular arrow badge with a white up-right arrow. The primary “Talk to AKPC” Button is unchanged.
- Site typography uses self-hosted Cabinet Grotesk for display and General Sans for body/UI; Geist Mono remains for technical labels.
- Removed homepage sections (Capabilities, Capacity, Industries, Quality, Business Solutions, Manufacturing Highlights) remain available on their dedicated routes and component files.
- Homepage uses one continuous warm-paper surface with light blueprint illustrations.
- Content is frozen: do not change industries, manufacturing claims, capacity figures, or quality information without approval.
- Do not invent certifications, machine specifications, or capabilities.

## Documentation
- `DESIGN.md` — visual system and component rules
- `PROGRESS.md` — completed work and known issues
- `TASKS.md` — current priorities
- `REFERENCE.md` — technical and reference findings
- `AGENTS.md` — working instructions for AI agents
