<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AK Precision Components Website

## Commands
- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint

## Stack
- Next.js 16.2.11 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- @heroicons/react
- Cabinet Grotesk + General Sans self-hosted via `next/font/local`; Geist Mono via `next/font/google`
- Vercel production deployment

## Design system
- Warm paper surface `#F5F3EC`; viewport `#E8E8E8`
- Deep ink `#17251F`; muted text `#5D645F`
- AKPC green `#5D8F68`; dark green `#4A7556`
- One continuous light homepage surface; no dark section backgrounds
- KREE8-informed proportions and typography, adapted to AKPC
- Read `DESIGN.md` before visual changes

## Project docs
Read these before starting work:
- `PROJECT.md` — purpose, architecture, routes
- `DESIGN.md` — visual system and component rules
- `PROGRESS.md` — completed work and known issues
- `TASKS.md` — current priorities
- `REFERENCE.md` — technical findings and references

## Conventions
- Components in `src/components/`, organized by feature
- Pages in `src/app/` using App Router
- Use `Container` and `Section` wrappers for consistent spacing
- Framer Motion via `AnimatedSection`
- Tailwind classes only (no CSS modules)
- Keep content and section order unless explicitly asked to change them

## Guardrails
- Do not invent manufacturing capabilities, machine specifications, certifications, or capacity figures.
- Do not modify website source without an approved task.
- Do not expose API keys, credentials, or secrets in chat, logs, docs, or Git.
- Do not commit automatically.
- Verify with type-check, lint, and build before reporting completion.
