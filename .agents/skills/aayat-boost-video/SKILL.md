---
name: aayat-boost-video
description: Create Aayat Boost ORS vertical product advertisements using the AI Antigravity Video Skill's Deep Dive 3D workflow while preserving Aayat Boost brand accuracy and health-claim safety.
---

# Aayat Boost video production brief

Use this project-specific brief together with the upstream `ai-antigravity-video-skill` installed in Antigravity. Do not copy or redistribute upstream files; its repository currently declares no license.

## Brand and asset rules

- Brand name: AAYAT BOOST.
- Product: ORS (oral rehydration salts).
- Use the user's supplied Aayat Boost sachet image as the authoritative package artwork. Do not redraw, retype, recolor, simplify, or invent label details.
- If building a 3D sachet, use the supplied image as the front-face texture. Create the pouch body, seals, thickness, folds, lighting, water, glass and lemon as separate 3D geometry. Do not describe a flat image with camera movement as full 3D.
- Do not invent ingredients, electrolyte quantities, sachet weight, water-mixing volume, manufacturer, approvals, efficacy claims or dosage instructions. Read exact product facts from the actual package before using them.
- Never claim that ORS prevents heatstroke, cures illness, boosts immunity or treats every kind of dehydration. Keep the story educational and avoid fear-based medical claims.
- Show the mixing-water volume only if it is legible on the supplied pack. Otherwise omit the quantity and show the pack instruction panel without inventing text.

## Default creative direction

- Format: 9:16 vertical, 1080×1920.
- Duration: 15 seconds unless the user requests otherwise.
- Visual style: premium cinematic 3D product commercial; teal/cyan liquid environment, clean white highlights, controlled warm lemon accent, physically plausible water droplets, realistic pouch material, macro product details, smooth camera choreography and strong depth of field.
- Keep the sachet readable and visually dominant. Do not obscure the brand mark with captions or effects.
- Build a short story arc: visual hook → hydration context → product reveal → clear brand end-frame.
- Narration should be concise and factual. Do not make medical promises.
- Music and sound effects must be original/procedural or properly licensed; do not imitate a specific creator's finished ad.

## Required workflow

1. Read the upstream Deep Dive 3D style guide before creating a project.
2. Create a 15-second storyboard and narration first. Identify every factual statement and verify it against the package or a reliable health source.
3. Ask for approval of the storyboard before rendering.
4. Use the upstream local pipeline (Kokoro voice, Whisper timing, Three.js scene code, headless Chrome capture, FFmpeg). No paid API, credits, stock footage or AI-video service.
5. Inspect a contact sheet and key frames. Verify package fidelity, spelling, caption timing, physical continuity, legibility and safe claims.
6. Render the MP4 and a cover frame. Never claim a render succeeded until the actual output file exists and has been inspected.

## Existing project integration

This repository already contains a Remotion/Three.js render path in `src/Video.tsx` and a GitHub Actions workflow. Treat it as a separate fallback/renderer, not as proof that the upstream Antigravity skill is installed. Do not replace the current renderer or its workflow without explicit approval.

GitHub-hosted Actions runners are not a guaranteed GPU workstation. The upstream skill's local speech models and 3D rendering pipeline are intended for a computer with Node.js 22+, Python 3.10+, FFmpeg and Chrome. Do not claim the entire upstream pipeline can run on an Android phone or a free GitHub runner without testing it.
