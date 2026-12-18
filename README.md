# Engineering Bookshelf Studio

[YouTube: @EngineeringBookshelf](https://www.youtube.com/@EngineeringBookshelf) · [Instagram: @engineeringbookshelf](https://www.instagram.com/engineeringbookshelf/)

Code-generated explainer videos. Every frame of [The Engineering Bookshelf](https://www.youtube.com/@EngineeringBookshelf) is written in React with [Remotion](https://www.remotion.dev) and narrated with an [ElevenLabs](https://elevenlabs.io) voice. That covers the long chapter videos, YouTube Shorts and Instagram reels. No video editor is involved: change the code, re-render, and the video updates.

What the channel covers:

- **Book explainers:** chapter-by-chapter visual explainers of *Designing Data-Intensive Applications* (2nd ed.), plus short reels that open with an everyday question ("Pressed Pay twice. Will you be charged twice?").
- **AWS and data engineering reels:** Spark (architecture, shuffle, out-of-memory errors, reading the Spark UI), Glue, Iceberg (CDC, time travel, schema evolution), Lake Formation, VPC networking, and a 6-part EKS series.

Narration is in Hinglish; all on-screen text, titles and captions are in English.

## How it works

```
script (.md)  →  ElevenLabs voice + timings (.json)  →  Remotion scenes (.tsx)  →  render  →  master (ffmpeg)  →  publish
```

1. **Script.** One markdown file per video, split into segments.
2. **Voice.** A script turns each segment into speech and records when each segment starts.
3. **Scenes.** React components read those timings, so every animation lands on the word it explains.
4. **Render and master.** Remotion renders 1080×1920 (reels) or 1920×1080 (long videos). ffmpeg mixes in the music bed with ducking under the voice and normalises loudness to about -17 dB.
5. **Covers.** Covers are rendered as Remotion stills from the same code.

## Repository layout

| Path | What it is |
|---|---|
| `src/Root.tsx` | Registers every composition: long videos, reels, covers, Instagram posts |
| `src/scenes-ch*/` | Scenes for the long chapter videos |
| `src/reel/` | Reels and Shorts (`ReelCq<Name>Hi.tsx`) and their cover stills |
| `src/insta/` | Instagram carousels and feed posts |
| `src/brand.tsx`, `src/common.tsx` | Brand colours, fonts and shared building blocks |
| `src/reel-*-hi.json`, `src/timing-hi/` | Voice timings that keep visuals in sync with narration |
| `content/scripts/` | Narration scripts, one file per video or reel |
| `scripts/` | Voice generation, rendering, mastering, music and sound-effect generation |
| `tools/reel-builder/` | Generates a new data-engineering reel from the shared template |
| `tools/youtube-upload/` | Browser-console helper that fills in the YouTube Studio upload form |
| `public/audio/` | Channel theme, music bed and sound effects (all generated with the scripts here) |
| `docs/` | Style guides: chapter videos, deep dives, curiosity reels, YouTube metadata |

## Getting started

Requirements: Node 20.19+ (or 22.13+), ffmpeg, Python 3, and an ElevenLabs API key for new narration.

```bash
git clone <this repo>
cd engineering-bookshelf-studio
npm install
cp .env.example .env    # then put your own ElevenLabs key in .env
npm run dev             # opens Remotion Studio to preview any composition
```

Voice files are not committed. To render an existing video, generate its narration first (step 2 below), or preview it silently in the Studio.

## Making a new reel

1. **Write the script** in `content/scripts/reel-cq-<key>-hi-script.md`.
2. **Generate the voice and timings:**
   ```bash
   npm run reel:voice -- "<voice name>" reel-cq-<key>-hi
   ```
   This writes the audio to `public/voiceover/` and the timings to `src/reel-cq-<key>-hi.json`.
3. **Register it:**
   ```bash
   python3 scripts/cq-register.py <key> 0
   ```
4. **Build the component** from the template, or write your own:
   ```bash
   python3 tools/reel-builder/build.py <key> <Name> <KEY>
   ```
   Then add the component and its cover `Still` to `src/Root.tsx`.
5. **Type check:**
   ```bash
   npx tsc --noEmit -p .
   ```
6. **Render, master and make the cover:**
   ```bash
   zsh scripts/cq-reel.sh <key>
   ```
   The final video goes to `out/reels/final/` and the cover to `out/reels/instagram/`.
7. **Check it:**
   - Loudness should be about -17 dB (`ffmpeg -af volumedetect`).
   - No frozen stretch over 1.5 s (`ffmpeg -vf mpdecimate`).
   - Look at a contact sheet of frames.

Check your remaining ElevenLabs credits with `node --env-file=.env scripts/credits.mjs`.

## Publishing notes

- **YouTube.** Upload in YouTube Studio and schedule there. `tools/youtube-upload/yt-template.js`, pasted into the browser console on the upload dialog, fills in the title, description, audience, language and schedule. Edit the values inside it first.
- **Instagram.** Meta Business Suite can schedule reels only if they're 90 seconds or shorter and no more than about four weeks ahead. Longer reels are posted from the phone.

## Content principles

- Explain in your own words and your own visuals; credit the books you explain.
- Don't use official AWS logos or copy material from paid courses.
- Keep API keys in `.env`, which git ignores; never commit them.

## Credits

Built with [Remotion](https://www.remotion.dev), [ElevenLabs](https://elevenlabs.io) and [ffmpeg](https://ffmpeg.org). The book explainers are based on *Designing Data-Intensive Applications*, 2nd ed. (Kleppmann & Riccomini, O'Reilly). This is an independent, unofficial project.
