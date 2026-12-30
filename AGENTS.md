# Nudge Website & Video Repo Instructions

Static marketing site for **Nudge** (`https://nudgehud.work/`), deployed directly from `main` via GitHub Pages (`CNAME`, `.nojekyll`). Editable Cinetic/Remotion video project lives in `video-src/`.

## Build & Deployment
- **Tailwind v4:** Any HTML or class change requires `npm run build:css` (`npx tailwindcss -i ./src/input.css -o ./style.css`) before QA or push.
- **Git Hygiene:** Keep `video-src/{node_modules,out,public/sfx,public/music}` gitignored. Leave untracked internal files (`ambient_hud_spec.md`, `website_handoff/assets/mockup.png`) uncommitted unless explicitly asked.

## Windows Encoding Guardrail (Critical)
- Never use bare Windows PowerShell 5.1 `Get-Content` / `Set-Content` when editing `.html`, `.md`, or `.txt` files—it defaults to Windows-1252 and turns `·`, `—`, and `✓` into `Â·` / `âœ“`. Always use `edit_file`, Python with explicit `encoding='utf-8'`, or `Get-Content -Encoding UTF8`.

## Product Truth & Cross-Page Sync
- Verified install sizes: **3.7 MB (Windows) · 5.4 MB (macOS)** (`Under 6 MB install`). Never reintroduce legacy `15.6 MB`, `11.4 MB`, `Under 15 MB`, or `Under 10MB` claims.
- Sync shared changes across `index.html`, `download.html`, `llms.txt`, `sitemap.xml`, `compare/*.html`, and `use-cases/*.html`.
- Keep `#video-chapters` timestamps in `index.html` aligned with `video-src/src/films/main/timeline.ts`.

## Nudge Video Standards (`video-src/`)
- **Everyday copy:** Use universal tasks (decks, client calls, appointments) over dev-only jargon.
- **Real brand mark:** The Nudge logo is lowercase **`n`** + emerald dot **`.`** (`#10B981`, matching `website_handoff/assets/icon.png` and `index.html` `.logo-container`). Never use `todo-banner/website_handoff/assets/logo1.svg`.
- **Intentional theme switching:** Default to dark studio mode (`#0B1112`); never strobe randomly. When showing Light Mode (`#F4F6F8`), motivate every dark ↔ light transition with a visible UI action (e.g., toggle flip → circular iris wipe, or ghost-bar curtain dock) and hold the destination theme cohesively (≥ 2.5 s).
- **Calm lo-fi audio:** Use soft ambient lo-fi (~`0.20` volume with ducking) so dry UI foley clicks lead cleanly—never loud upbeat synth beds.
- **Unhurried interaction & turns:** Give cursor actions `16–22 f` glide + `10–14 f` hover settle before clicking + `24–42 f` reaction hold. Use `<Push>` turns and lateral camera pans rather than slow-zoom-only cuts.
- **Safe zones & poster:** Keep bottom-right `280×100 px` clear on the finale lockup for `#video-audio-overlay`. Extract `website_handoff/assets/hero-poster.png` from a settled sharp frame, never mid-blur arrival.
- **4K vertical social default:** Always render vertical reels/Shorts (`9:16`) at **true 4K (`2160×3840`, `--scale=2`)** in Remotion with `bt709` + subtle anti-banding dither (`noise=alls=1:allf=t`, `CRF 14–15`, `High@L5.1`). Deliver the 4K master for both YouTube Shorts and Instagram Reels (Lanczos `1080×1920` @ `14 Mbps` only as an optional secondary copy).
