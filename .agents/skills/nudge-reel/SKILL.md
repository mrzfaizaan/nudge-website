---
name: nudge-reel
description: >-
  End-to-end Nudge vertical reel creator (9:16): brainstorms the concept, writes a
  cold-start blueprint, builds the Remotion composition in video-src/, QAs key stills,
  renders true 4K (2160x3840) with anti-banding dither, and outputs the social upload pack
  (youtube.txt, IG caption, thumbnails).
---

# Nudge Reel Creator (`Idea → 4K Master → Social Pack`)

Run this workflow whenever the user invokes `/nudge-reel <idea>` (or asks to make a new Nudge reel, Short, or TikTok).

## Mandatory Context (Load First)
1. Read `E:\AgenticAI\nudge-website\AGENTS.md` (brand mark, theme rules, verified sizes, 4K default).
2. Read `E:\AgenticAI\nudge-website\.agents\skills\nudge-video-pipeline\SKILL.md` (Windows Remotion render flags, 4K FFmpeg recipe, gotchas).
3. Read `E:\AgenticAI\nudge-website\docs\plans\07-video-content-plan.md` (existing Formats A/B/C and series roadmap).
4. If the user provides reference URLs (Instagram/YouTube/TikTok), inspect them via the `browser` subagent (`Model: "flash"`) before brainstorming.

## Guardrails (Never Violate)
- **Real brand mark:** Bold lowercase **`n`** + emerald dot **`.`** (`#10B981`, matching `website_handoff/assets/icon.png` and `index.html` `.logo-container`). **Never** use `todo-banner/website_handoff/assets/logo1.svg`.
- **Intentional theme switching:** Default to dark studio (`#0B1112`). Never strobe randomly. If showing Light Mode (`#F4F6F8`), motivate every dark ↔ light flip with a visible UI action (e.g. toggle flip → SVG `<circle>` iris wipe, or 6px emerald ghost bar pulling a dark curtain down) and hold each theme ≥ 2.5 s.
- **Verified product truth:** `Under 6 MB install` · `3.7 MB (Windows) · 5.4 MB (macOS)` · `One local .md file` · `No accounts. No cloud.` Everyday tasks from `video-src/src/data/tasks.ts`.
- **Cinetic kit gotchas:** Use `fonts.inter` (not `fonts.sans`), `<Pointer clicks={[frame]} />` (not `click: true`), and SVG `<circle>` for iris rims on 9:16 canvases.
- **Windows encoding safety:** Never use bare PowerShell 5.1 `Get-Content` / `Set-Content` on `.md`/`.html`/`.ts`.

## 5-Phase Execution Flow

### Phase 1 — Brainstorm & Confirm (Gate)
1. Summarize the hook, pacing, visual mechanic, and intentional theme arc (Dark-only or Dark → Light → Dark).
2. Ask at most **1 concise clarifying question** if format/length/CTA is ambiguous.
3. Propose 2–3 tight creative options if starting fresh, then get user approval before writing code.

### Phase 2 — Cold-Start Blueprint
Write a numbered plan in `E:\AgenticAI\nudge-website\docs\plans\XX-reel-<slug>-blueprint.md` with:
- Frame-by-frame beat sheet (`30 fps`, `1080×1920` logical canvas, safe zone `x: 90..990`, `y: 220..1620`)
- Exact theme transitions, SFX cues (`kenney-interface-*.ogg`, `kenney-rpg-cloth3.ogg`), and calm lo-fi `bed.mp3` (~`0.20` vol)
- Existing components to reuse (`NudgeBanner`, `NudgeMark`, `NUDGE_DARK`/`NUDGE_LIGHT`, `NUDGE_COPY`)
- Rollback note (isolated folder in `video-src/src/films/<id>/` + 1 line in `src/films.ts`)

Update `docs/plans/07-video-content-plan.md` to track the new reel.

### Phase 3 — Build & Still QA
1. Create `video-src/src/films/<id>/{timeline.ts, ..., <Component>.tsx}` and register in `video-src/src/films.ts`.
2. Typecheck: `npx tsc --noEmit` (from `E:\AgenticAI\nudge-website\video-src`).
3. Render 6–8 key stills across every act & transition (note `--frame <n>` is required):
   ```powershell
   $env:CINETIC_GL="swangle"; $env:CINETIC_TIMEOUT="60000"; $env:CINETIC_CONCURRENCY="1"
   node scripts/frames.mjs still --film <id> --frame <n>
   ```
4. Inspect **every** still with `read_file`. Fix contrast, alignment, oval rims, or stagger issues before rendering video.

### Phase 4 — True 4K Master Render & Check
Render at **true 4K (`2160×3840`, `--scale=2`)** per `nudge-video-pipeline` §2b:
```powershell
$env:CINETIC_GL="swangle"; $env:CINETIC_TIMEOUT="60000"; $env:CINETIC_CONCURRENCY="1"
npx remotion render src/index.ts <id> out/<id>-4k.mp4 --scale=2 --gl=swangle --timeout=60000 --concurrency=1 --crf=14 --pixel-format=yuv420p
ffmpeg -y -v error -i out/<id>-4k.mp4 -vf "noise=alls=1:allf=t" -c:v libx264 -profile:v high -level:v 5.1 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -crf 15 -preset slow -c:a aac -b:a 192k -movflags +faststart out/<id>-4k-master.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt,color_space,bit_rate,duration -show_entries format=size -of default=noprint_wrappers=1 out/<id>-4k-master.mp4
```
Optionally create `out/<id>-ig-1080p.mp4` (`scale=1080:1920:flags=lanczos`, `14M` bitrate) only if requested.

### Phase 5 — Social Upload Pack
Invoke `nudge-reel-pack` steps:
- Copy primary (`f_lockup`) and alt minimalist (`f_hook`) frames to `out/thumbnail-<id>.png` and `out/thumbnail-<id>-alt.png`.
- Write `out/youtube-<id>.txt` (3 titles `< 70` chars, description, tags `< 500` chars, pinned comment, studio settings).
- Return a concise Instagram caption + clickable links to all outputs.
