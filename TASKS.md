# Tasks

## Recent completed
- [x] Compact the homepage to Hero → video → Component families → Process → contact CTA → scenic closing.
- [x] Restore the original Precision in Motion video section after the Hero.
- [x] Add the scenic closing image with paper fade and panel-radius clip.
- [x] Reduce the global footer to one row and move it outside the rounded panel.
- [x] QA at 390/768/1024/1280/1440; `tsc`, ESLint, and production build pass.
- [x] Refine the secondary CTA as a horizontal Circular Arrow Pill with a single-line label and a 36px AKPC-green arrow badge.
- [x] Restore the primary “Talk to AKPC” button and compact contact section; replace the shared `softGhost` variant with the dedicated CTA.
- [x] Review and commit the compact homepage as `9613f25`; deploy to Vercel production.
- [x] Commit the earlier Soft Ghost CTA refinement and project docs as `3a83633`.
- [x] Migrate site-wide typography to self-hosted Cabinet Grotesk + General Sans, retaining Geist Mono for technical labels; QA at 390/768/1024/1280/1440 and all checks pass.

## Current priorities
- [ ] Review, commit, push, and deploy the Cabinet Grotesk + General Sans typography release.
- [ ] Connect Google Gemini, Groq, and OpenRouter via `/connect` using free tiers.
- [ ] Verify free coding/tool-calling models and record exact limits.
- [ ] Decide the local fallback path:
  - free memory and retry 2B in OpenCode, or
  - approve a smaller 0.8B model, or
  - use direct Ollama for small batch edits only.
- [ ] Confirm DCP defaults are sufficient; do not over-prune.
- [ ] Smoke-test MCPs after provider changes.

## Content decisions (do not change yet)
- [x] Homepage industries resolved by removing the section; `/manufacturing/industries` is the single source.
- [ ] Decide whether to keep “Component families we machine.” or use “Trusted Partners In.”
- [ ] Verify any capacity, compliance, or certification claims before adding them.
- [ ] Decide whether internal pages should adopt the homepage paper system.

## Deferred
- [ ] Clean or ignore `reference/` QA screenshots and `opencode.json` as appropriate.
- [ ] Consider a 4B local model only after 2B works and memory allows; do not download now.

## Guardrails
- Do not modify website source without an approved task.
- Do not invent manufacturing claims or certifications.
- Do not commit automatically.
- Never put API keys or secrets in docs, chat, logs, or Git.
