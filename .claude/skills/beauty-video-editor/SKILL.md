---
name: beauty-video-editor
description: Edit raw beauty/lipstick clips into 9:16 Spanish-captioned Reels in the DANASHEEL house style (Remotion + FFmpeg). Use when the user uploads model/product footage and asks for a Reel, TikTok or Short.
---

# DANASHEEL beauty Reel editor

The reference build is `reel/` (Remotion 4): `src/Reel.tsx` holds the shot list, captions and motion, and `src/brand.ts` holds the brand tokens. For a new video, copy it and change only the `SEGS` cut list, the caption text and the `brand.ts` product fields.

## Workflow (stop at every ⏸)
1. **Audit:** `ffprobe` the clip (resolution, rotation flag, fps, colour transfer, audio level) and make a 1-frame-per-second contact sheet.
2. **Transcribe:** faster-whisper `large-v3`, `word_timestamps=True`, language `es`. Feed it a numpy array decoded with ffmpeg to 16 kHz mono WAV: passing a file path fails with the installed PyAV.
3. ⏸ **Confirm the transcript with the user before burning any captions.** Whisper mishears beauty Spanish (for example "cómo se me ve" came out as "cómo se mueve"). Listen again on any phrase that sounds odd.
4. ⏸ Present the hook options and shot plan. Flag brand, shade, price or claims that are not said on camera.
5. **Grade:** `ffmpeg -vf "lut3d=reel/luts/clean-girl-4.cube,fps=30,format=yuv420p" -crf 14` → `reel/public/graded.mp4`. Apply the grade before Remotion, never inside it.
6. **Render:** `npx remotion render src/index.ts Reel out/raw.mp4 --browser-executable=/opt/pw-browsers/chromium --crf=16`.
7. **Audio:** two-pass `highpass=f=80,loudnorm=I=-14:TP=-1:LRA=11` (linear), AAC 192k, `+faststart`. Verify with `ebur128`.
8. ⏸ Send the preview. Check stills at the hook, each caption and the end card before saying it's done.

## Colour
- **CLEAN GIRL 4 LUT at 100%** is the approved house grade (the user chose it).
- Known side effect: about 10 ΔE brighter, and lips shift from berry toward coral. Offer an un-graded export when the shade must match exactly (product pages, ads).
- No other filters, beauty smoothing or auto-colour.

## Brand tokens
| Token | Hex | Use |
|---|---|---|
| Ivory | `#F7F1EC` | End-card overlay, text on berry |
| Cocoa | `#2B1B1E` | Text, CTA pill, letterbox |
| Berry | `#8E2F4B` | Keyword highlight boxes |
| Mauve | `#B57C86` | Secondary accent |
| Nude | `#E8C7BE` | Soft accents |
| Orange | `#FF904A` | Logo underline only |
| Ink | `#2F2F2F` | Logo wordmark |

- **Logo:** `reel/public/wordmark.png`, a transparent cut-out of `brand/danasheel-wordmark.jpg`, with an animated orange underline below it.
- **Fonts:** Playfair Display Italic 600 for the hook and product name; Montserrat 800 for captions, 600 for the CTA (`@remotion/google-fonts`).

## Captions
- 2–4 words per pop-up, timed to the word timestamps.
- White Montserrat 800, 74 px, soft cocoa shadow.
- Spring scale-in from 0.85 to 1.
- Key benefits in UPPERCASE, in berry boxes (e.g. HIDRATANTE, MATE, Nº 7, EL TONO). At most one highlight per pop-up.
- **Safe zone on 1080×1920:** 250 px from the top, 400 px from the bottom, 80 px at the sides. Captions sit about 460 px above the bottom edge.
- No spoken captions during the hook; the hook text alone.

## Hook (0:00 – ~2.5 s)
- Cold-open on the strongest testimonial line, not the start of the clip.
- Two-line text in the upper third: Playfair italic line ("Por fin encontré") plus a Montserrat berry box ("MI TONO").
- No brand name in the first 3 s.
- If an application or swatch clip exists, prefer it for the hook.

## Camera motion presets
| Preset | Values |
|---|---|
| Push-in | Scale 1.00→1.10 over the shot, ease in-out cubic |
| Lip close-up | 1.05→1.15, `transform-origin` on the lips (about 44% 42%) |
| Cut snap | Extra 1.04→1.00 over 5 frames on every cut |
| Whip | translateX 140→0 px plus blur 14→0 over 6 frames, on the third shot only |
| Hold | Any shot under 1 s stays at 1.03–1.05 |

- Cut every 1.5–4.5 s, on word boundaries.

## End card (~1.9 s)
- Freeze the last frame and fade in an ivory 90% overlay.
- Stack: wordmark → orange underline → product name (Playfair) → SHADE in berry → cocoa CTA pill.
- Default CTA: "Disponible en el link de la bio".

## Output
1080×1920, 30 fps, H.264, about 15 s, −14 LUFS, true peak −1 dB. Spanish: neutral Latin American (ustedes, not vosotros).
