# GEMINI.md

This file guides Gemini CLI and Google AI Studio agents in this repository. The shared project instructions live in `AGENTS.md` and are imported below.

@AGENTS.md

## Gemini-specific notes

- The project now runs on Next.js, not the Vite template that AI Studio scaffolded. Don't recreate `vite.config.ts`, `index.html` or `src/main.tsx`.
- Put generated images in `public/images/` and reference them as `/images/<file>` from `src/data/propertyData.ts`.
- When you change shared conventions, commands or layout, update `AGENTS.md` rather than this file, so Claude and other agents stay in sync.
