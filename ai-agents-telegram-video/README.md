# AI Agents in Telegram – Motion Graphics Video (Khmer)

A 67-second, 1920×1080 motion graphics video. It shows one AI-connected Telegram bot working as an AI Agent in 5 Telegram groups: it collects daily reports, follows up on missing ones, summarizes them and sends one Summary Report to managers. The voiceover is in Khmer (Edge TTS, voice `km-KH-SreymomNeural`), with Khmer captions synced to the voice.

## Scenes
1. Hook: chasing reports every day
2. One bot connected to 5 groups
3. The AI Agent at work in the groups (request, replies, reminder)
4. AI collects, checks and summarizes the reports
5. Summary Report sent to managers
6. Results
7. Outro: AI Agents course, AI For Business

## Files
- `src/scenes/` – one file per scene
- `public/vo/script.tsv` – Khmer narration script (edit, then regenerate audio)
- `public/vo/*.mp3`, `src/vo.json` – voice audio and word timings that drive the animation timing
- `public/fonts/` – Moul (headings) and Battambang (body), bundled locally

## Commands
```bash
npm i
npx remotion studio      # preview
npm run render           # writes out/ai-agents-telegram.mp4
```
