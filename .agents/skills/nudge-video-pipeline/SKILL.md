---
name: nudge-video-pipeline
description: >-
  Render Nudge Cinetic Remotion films on Windows, transcode Rec.709 faststart MP4 assets
  into website_handoff/assets, update hero-poster.png, rebuild Tailwind CSS, and run
  local HTTP + browser QA before deploying nudge-website.
---

# Nudge Video-to-Website Pipeline

Run from `E:\AgenticAI\nudge-website\video-src` unless noted.

## 1. Windows Remotion Render & Check
Set software WebGL + extended timeout + single concurrency in PowerShell before any full Remotion `final` render (concurrency `2` can flake `localhost:3000/public/logos/*.svg` with `404`):
```powershell
$env:CINETIC_GL="swangle"; $env:CINETIC_TIMEOUT="60000"; $env:CINETIC_CONCURRENCY="1"
npx tsc --noEmit
node scripts/frames.mjs final --film main
node scripts/frames.mjs check out/main.mp4 --film main
```
Gotchas:
- `frames.mjs still` requires `--frame <n>` (bare positional frame renders frame `0`).
- `frames.mjs check <file>` and `frames.mjs motion <file>` take `<file>` as the first positional arg.
- `sfx.mjs music <url> --as bed` skips download if `public/music/bed.mp3` exists—delete `bed.mp3` first when swapping tracks, and clean unused keys from `public/music/music.json`.
- Cinetic kit API: use `fonts.inter` (not `fonts.sans`), and pass `clicks={[frame]}` on `<Pointer>` (not `click: true` inside `PointerKey`).
- On 9:16 compositions (`1080×1920`), draw circular iris rims with an SVG `<circle>` matching `clipPath: circle(r px at x y)` — CSS `borderRadius: '50%'` on a full-bleed `<AbsoluteFill>` draws an oval.

## 2. Web Export & Sharp Poster
Transcode Rec.709 `+faststart` MP4s into `..\website_handoff\assets\`:
```powershell
ffmpeg -y -v error -i out/main.mp4 -c:v libx264 -profile:v high -level:v 4.1 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -crf 21 -preset slow -c:a aac -b:a 128k -movflags +faststart ..\website_handoff\assets\hero.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt,color_space,r_frame_rate,duration -show_entries format=size -of default=noprint_wrappers=1 ..\website_handoff\assets\hero.mp4
```
Extract `hero-poster.png` at a settled post-arrival timestamp (e.g. `5.87 s` / `f176`), then inspect via `read_file` to confirm crisp text.

## 2b. Vertical Social / Instagram Reels & Shorts Quality Rule (4K Master + Anti-Banding)
Never upload low-bitrate `CRF 20` vector/dark-gradient reels to Instagram (~`700 kbps` triggers severe IG re-compression & blocking). Always render a **true 4K (`2160×3840`) supersampled master** via Remotion `--scale=2`:
```powershell
$env:CINETIC_GL="swangle"; $env:CINETIC_TIMEOUT="60000"; $env:CINETIC_CONCURRENCY="1"
# 1) True 4K (2160x3840) master from Remotion
npx remotion render src/index.ts <composition-id> out/<id>-4k.mp4 --scale=2 --gl=swangle --timeout=60000 --concurrency=1 --crf=14 --pixel-format=yuv420p

# 2) True 4K deliverable for BOTH YouTube Shorts and Instagram Reels (default rule)
ffmpeg -y -v error -i out/<id>-4k.mp4 -vf "noise=alls=1:allf=t" -c:v libx264 -profile:v high -level:v 5.1 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -crf 15 -preset slow -c:a aac -b:a 192k -movflags +faststart out/<id>-4k-master.mp4

# 3) Optional secondary copy: Instagram-optimal 1080x1920 Lanczos downscale (14 Mbps, 18 Mbps cap)
ffmpeg -y -v error -i out/<id>-4k.mp4 -vf "scale=1080:1920:flags=lanczos,noise=alls=1:allf=t" -c:v libx264 -profile:v high -level:v 4.2 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -b:v 14M -maxrate 18M -bufsize 28M -preset slow -c:a aac -b:a 192k -movflags +faststart out/<id>-ig-1080p.mp4
```
Note: In the Instagram app, enable **Settings → Media Quality → Upload at highest quality**.

## 2c. Social Upload Deliverables
For vertical reels/Shorts (`9:16`), also generate beside the 4K master in `out/`:
- `thumbnail-<id>.png` (`1080×1920` from the settled finale lockup frame, centered inside 1:1 / 4:5 IG grid crop) + optional minimalist alt cover.
- `youtube.txt` with 3 title options (`< 70` chars), verified description (`3.7 MB Windows · 5.4 MB macOS`, `Under 6 MB`, `No accounts. No cloud.`), comma-separated tags (`< 500` chars), and pinned comment.

## 3. Website Sync & Live Browser QA
From `E:\AgenticAI\nudge-website`:
1. Sync walkthrough duration & `#video-chapters` in `index.html`, bump `<lastmod>` in `sitemap.xml`, and rebuild CSS (`npm run build:css`).
2. Verify zero UTF-8 mojibake or stale sizes (`Select-String -Encoding utf8`).
3. Start local static server (`python -m http.server 4173`) and verify via `browser` subagent: desktop (`1440×900`) above-the-fold fit, `#hero-watch-demo` jump + chapter seeking (`HTTP 206`), inline `Mute Sound` placement, mobile (`390×844`) drawer, and `download.html` character rendering.
4. Stop local server, check `git status -s` (leave untracked internal scratch files out), commit, and `git push origin main`.
