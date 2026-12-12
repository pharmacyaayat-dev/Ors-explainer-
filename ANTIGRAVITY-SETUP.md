# Antigravity setup for Aayat Boost

This repository now contains a project-specific skill at `.agents/skills/aayat-boost-video/SKILL.md`.

## Important

The upstream `monu564100/ai-antigravity-video-skill` repository has no declared license at the time this integration was checked. This project therefore links to it as an external dependency and does not copy its scripts, style assets or examples.

The upstream workflow is local-computer software. It requires Antigravity (or another agent with terminal access), Node.js 22+, Python 3.10+, FFmpeg, Google Chrome and roughly 1 GB of local model downloads. It is not a browser-only Android app.

## Install on a computer

1. Clone this Aayat Boost repository to the computer and open that folder in Google Antigravity.
2. In the Antigravity terminal, clone the upstream skill outside this repository:

   ```bash
   mkdir -p "$HOME/.gemini/antigravity/skills"
   git clone https://github.com/monu564100/ai-antigravity-video-skill "$HOME/.gemini/antigravity/skills/ai-antigravity-video-skill"
   ```

3. Run its setup and self-test:

   ```bash
   bash "$HOME/.gemini/antigravity/skills/ai-antigravity-video-skill/scripts/setup.sh"
   bash "$HOME/.gemini/antigravity/skills/ai-antigravity-video-skill/scripts/selftest.sh"
   ```

4. Start a new Antigravity conversation in this repository and ask it to read `.agents/skills/aayat-boost-video/SKILL.md` and the upstream `SKILL.md`, then create the Aayat Boost 15-second Deep Dive 3D ad.

## First production prompt

Read `.agents/skills/aayat-boost-video/SKILL.md` and the upstream Deep Dive 3D style guide. Build a 15-second, 9:16 premium cinematic 3D product ad for AAYAT BOOST ORS. Use the supplied Aayat Boost sachet photo as the exact front-face texture on a physically modeled sachet; do not invent or redraw packaging text. Create a storyboard and narration first and wait for my approval. Use only factual, package-supported ORS statements. Render locally with the free code-based pipeline, inspect the contact sheet and key frames, then deliver the MP4 and cover frame. Do not use paid APIs, AI-video credits, stock footage or upload the video anywhere.

## Android / GitHub-only limitation

If you only have an Android phone and GitHub web access, you can store and edit the project files, but you cannot run the upstream local Antigravity setup there. The existing GitHub Actions Remotion workflow is a separate renderer and does not automatically execute the upstream skill.
