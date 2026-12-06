# Technical Reference

## KREE8 reference
- Live reference: `https://kree8.studio/`.
- `kree8.com` is parked/unreachable; Wayback captures are not the live site.
- Measured at 1440: sidebar 320px, panel 1100px, content 660px reading / 860px wide, panel radius 29px, card radius 26px, media 18px.
- Measured type: 56px hero / 600 / 1.19 / −0.04em; 24px section statement / 500 / 1.6; 16px body / 400 / 1.5; 14px uppercase labels.
- AKPC adaptation: 52px desktop hero, 34px mobile; 28–34px section display; 20–24px description; 19px card titles; 16px body.

## Scenic closing asset
- File: `public/images/scenic-closing.jpg` — 2400×1000, ~322 KB, JPEG.
- Landscape: Unsplash `photo-1650647526661-5dee44d4b62a` (rolling hills, pale sky), cropped to 2.4:1.
- Plane: Unsplash `photo-1614685761383-1f68ab08a770` (small vintage propeller plane), extracted from its sky and composited at ~60% width / 37% height.
- Processing: sage grade (saturation 0.40, paper blend 0.20, green overlay 0.08), top 20% baked fade to `#F5F3EC`; the component adds a 12% CSS mask.
- License: Unsplash License — free commercial use and modification, attribution not required. Record new sources if the asset is replaced.
- Built-in image generation was unavailable (empty API balance); this is a licensed photo composite, not a generated image.

## Typography fonts
- Official sources: `https://www.fontshare.com/fonts/cabinet-grotesk`, `https://www.fontshare.com/fonts/general-sans`.
- Local files: `src/app/fonts/CabinetGrotesk-Variable.woff2` — 41,920 bytes, SHA-256 `8d5d1213c3913508dcf8b2c76c8c0a91a559529736fab33ad89a5c7030a1d8d9`; `src/app/fonts/GeneralSans-Variable.woff2` — 38,132 bytes, SHA-256 `49d3fbd2f1bcc9850d8d939cabf107d6ade508ce08419fca466b06879e4a0a8e`.
- Use: Cabinet Grotesk for display; General Sans for body and UI; Geist Mono for technical labels.
- License: ITF Free Font License v2.0. Free for commercial use and self-hosting; no modification, subsetting, format conversion, renaming/metadata changes, redistribution, or serving to third parties without consent. The local files are official and unmodified.
- Implementation: `next/font/local` with `weight: "100 900"` for Cabinet and `weight: "200 700"` for General, `display: "swap"`. Geist Mono remains `next/font/google`.

## Hardware and storage
- MacBook Air M3, 8 cores, 8 GB unified memory, macOS 15.7.4.
- Storage: 228 GB total; ~19 GB free before the 3.1 GB model download.
- Swap was ~11 GB used during local inference; memory pressure is the limiting factor.
- Node 22.23.5, npm 10.9.9, Python 3.13.9, Homebrew 7.0.18, OpenCode 2.2.5.

## Ollama
- Version 0.40.19, installed via Homebrew.
- Model: `qwen3.5:2b`, 3.1 GB, MLX runner, 8K context.
- Manual server command:
  ```sh
  OLLAMA_CONTEXT_LENGTH=8192 OLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve
  ```
- Start/stop:
  ```sh
  ollama serve
  ollama stop qwen3.5:2b
  ```
- Direct warm inference: ~1.6s for a short prompt, ~12.5 tok/s prompt eval, ~10.3 tok/s generation.
- OpenCode + local 2B timed out even in a minimal no-MCP workspace at current memory pressure. Do not pull 4B until 2B is viable.

## OpenCode local agents
- `~/.config/opencode/agents/local.md` — Ollama 2B, primary, built-in tools only, MCP calls denied.
- `~/.config/opencode/agents/local-browser.md` — same plus selected Chrome DevTools actions.
- Agent `model` does not override an already-selected session model; use `/models` or `opencode run --model ollama/qwen3.5:2b`.
- Permissions are ordered; last match wins. MCP actions use `<server>_<tool>`.
- `execute` is Code Mode; denying it lists MCP tools directly, so keep it allowed and deny specific MCP actions instead.

## Cloud providers
- Google Gemini, Groq, and OpenRouter are approved but not connected.
- Use `/connect`; never place keys in project config or chat.
- OpenCode does not document automatic quota/rate-limit failover. Use `/models` or per-agent models.
- Verify free-tier limits and tool-calling support from official pages before relying on a provider.

## MCPs
- Connected: 21st, chrome-devtools, context7, firecrawl, rea, shadcn.
- 21st auth uses `Authorization: Bearer {file:~/.config/opencode/secrets/21st-api-key}`; key file is mode 600 and outside Git.
- If the 21st key is rotated, run `~/.config/opencode/set-21st-key.sh` and reload config.
- REA is connected but should be used selectively; its 209 tools are too much overhead for small local models.

## DCP
- `opencode-dcp` 3.2.2 is installed and loaded.
- `~/.config/opencode/dcp.jsonc` contains only `$schema`; defaults apply.
- Keep pruning conservative; project docs carry decisions that must survive context compaction.

## Config backups
- `~/.config/opencode/backups/20261204-040806/` contains the baseline configs and state.
- Restore a file by copying it back to its original path, then reload OpenCode config.
