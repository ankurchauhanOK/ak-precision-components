# Progress

## Completed
- Homepage redesign to the approved KREE8-informed light system.
- One continuous `#F5F3EC` paper surface; no dark section backgrounds.
- Light blueprint illustrations; machine photos unchanged.
- 52px desktop hero, 34px mobile hero; 24px section descriptions; 19px card titles.
- Panel max 1100px, reading column 660px, wide content 860px.
- Footer moved outside `<main>`; later reduced to a single row below the rounded panel.
- Responsive QA at 1440, 1280, 1024, 768, and 390.
- Fixed ACE VMC image, Capacity balance, duplicate Quality CTA, unequal Industry cards, duplicate SVG IDs.
- `npx tsc --noEmit`, `npx eslint src --max-warnings=0`, and `npm run build` pass; 27 static entries.
- Merged to `main` at `8585c78`; Vercel production deployment is READY.
- 21st.dev MCP authentication fixed with a file-based Bearer key outside Git.

## Compact homepage and scenic close
- Homepage structure: Hero → Precision in Motion video → Component families → Process → compact contact CTA → scenic closing.
- Committed as `9613f25` and deployed to Vercel production.
- Restored the original Precision in Motion video section after the Hero: unchanged component, 16:9 player, `/videos/cnc-to-vmc.mp4`, and the CNC Turning → Precision Component → VMC Machining → Finished Part steps.
- Removed Capabilities, Capacity, Industries, Quality & Compliance, Business Solutions, and Manufacturing Highlights from the homepage only; their components and dedicated routes remain.
- Contact band shortened to one CTA row; Process eyebrow no longer carries obsolete section numbering.
- Added `ScenicClosing`: 2400×1000 composite of Unsplash rolling hills and a small vintage propeller plane, sage-graded with a baked paper fade and a CSS top mask; 320/380/460px heights.
- Footer reduced to one row (mark, six essential links, copyright) and moved outside the rounded paper panel onto the viewport surface.
- QA at 390/768/1024/1280/1440: no horizontal overflow, no dark section backgrounds, no removed-section text, video plays on desktop and mobile, plane visible and crop-safe, footer compact and outside the panel.
- `npx tsc --noEmit`, `npx eslint src --max-warnings=0`, and `npm run build` pass; 27 static routes.

## Circular Arrow Pill
- Committed as `cc0c969` and deployed to Vercel production.
- Replaced the committed `softGhost` Button variant with a dedicated horizontal secondary CTA on the homepage: 48px high, translucent white body, one-line dark-green label, and a 36px AKPC-green circular badge containing a white up-right arrow.
- Restored the primary “Talk to AKPC” Button to its original 210×52 desktop size, colors, type, radius, and hover; the shared Button API no longer has a `softGhost` variant.
- Contact section returns to its compact height: 288px at 1440, 307px at 1024, 414px at 390.
- QA at 390/1024/1440: both CTAs are horizontal pills, only the arrow badge is circular, the secondary label stays on one line, and there is no overflow.
- `npx tsc --noEmit`, `npx eslint src --max-warnings=0`, and `npm run build` pass; 27 static routes.

## Typography — Cabinet Grotesk + General Sans
- Self-hosted official Fontshare variable WOFF2: Cabinet Grotesk for display, General Sans for body/UI; Geist Mono retained for technical labels and footer copyright.
- Applied site-wide through `next/font/local` tokens and display/body CSS variables; Inter removed.
- QA at 390/768/1024/1280/1440: h1 remains three lines at every width, no horizontal overflow, CTA labels single-line, fonts loaded with no fallback, CLS 0.
- Internal spot checks on `/manufacturing`, `/about`, `/contact`, and `/software`: Cabinet headings, General Sans body, no overflow.
- `npx tsc --noEmit`, `npx eslint src --max-warnings=0`, and `npm run build` pass; 27 static routes.
- Uncommitted pending release to GitHub and Vercel.

## Hybrid AI setup
- Backed up OpenCode configs to `~/.config/opencode/backups/20261204-040806`.
- Installed Ollama 0.40.19; downloaded Qwen3.5 2B (3.1 GB).
- Added Ollama model override with 8K context / 2K output and text-only input.
- Added `local` and `local-browser` OpenCode agents with reduced permissions.
- Direct Ollama inference works: warm prompt ~1.6s, ~12.5 tok/s prompt eval, ~10.3 tok/s generation.
- OpenCode + local 2B currently times out at 8 GB RAM with ~11 GB swap used, even in a minimal no-MCP workspace. This is a hardware/memory limitation, not a model download failure.
- Cloud providers Gemini, Groq, and OpenRouter are not connected yet.

## Known issues
- 8 GB unified memory and heavy swap make local OpenCode use impractical without freeing memory or using a smaller model.
- No documented automatic provider/quota failover in OpenCode; use manual switching.
- Internal pages still have page-specific white hero bands; they were not part of the homepage refinement.
- Capacity/compliance claims remain intentionally unverified and should not be expanded without evidence.
- `AGENTS.md` previously contained stale palette/font information; project docs now record the actual system.

## Next
1. Review, commit, push, and deploy the Cabinet Grotesk + General Sans typography release.
2. Connect Gemini, Groq, and OpenRouter through `/connect`; verify free models and tool calling.
3. Decide local fallback: free memory, try a smaller 0.8B model, or use direct Ollama only.
4. Resolve content decisions separately; do not change copy during visual work.
