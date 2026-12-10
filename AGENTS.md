# AGENTS.md

Guidance for AI coding agents working in this repository. `CLAUDE.md` and `GEMINI.md` import this file, so keep shared instructions here.

## Project

**Deodar House: Bhimtal Lakeside Suite** is a single-page marketing and booking-enquiry site for a lakeside Airbnb suite in Bhimtal, Kumaon, Uttarakhand. It was scaffolded in Google AI Studio as a Vite app and has since moved to **Next.js (App Router)**. The page is prerendered statically at build time and then hydrated. Everything interactive runs on the client. There is no backend or API route, and the booking form validates input on the client and shows a confirmation without sending anything.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS v4 through `@tailwindcss/postcss` (`postcss.config.mjs`), with theme tokens declared in `src/app/globals.css` under `@theme`
- Fonts are loaded with `next/font/google` in `src/app/layout.tsx`
- `motion` for animation, `lucide-react` for icons
- `@google/genai`, `express` and `dotenv` are in the dependencies but **are not used in `src/`** yet. Don't assume a server exists.

## Commands

```bash
npm install        # install dependencies
npm run dev        # Next dev server on http://localhost:3000 (binds 0.0.0.0)
npm run build      # production build to .next/
npm run start      # serve the production build on port 3000
npm run lint       # type-check only (tsc --noEmit); there is no ESLint
```

There is no test runner. Treat `npm run lint` and `npm run build` as the checks to run before you finish a change.

## Layout

```
next.config.ts              Next.js config
postcss.config.mjs          Tailwind v4 PostCSS plugin
public/images/              Property and attraction JPGs, served at /images/...
src/app/layout.tsx          Root layout: <html>, next/font setup, SEO/OG metadata
src/app/page.tsx            Route "/" (server component) that renders <HomePage />
src/app/globals.css         Tailwind import, @theme design tokens, base styles
src/data/propertyData.ts    All content (types, gallery, room tabs, attractions, itinerary, pricing)
src/components/
  HomePage.tsx              Client boundary: page composition + shared "saved spots" state
  Header.tsx, Footer.tsx
  Hero.tsx
  SuiteShowcase.tsx         Gallery + room tabs
  BhimtalGuide.tsx          Attractions (category filter, save/unsave spots)
  StayDetailsAndBooking.tsx Pricing, house details, enquiry form with validation
  ResilientImage.tsx        <img> with a styled fallback when loading fails
```

## Conventions

- **Content lives in `src/data/propertyData.ts`.** Edit copy, prices, attractions and images there, not inline in components. Add or extend the exported interfaces when the shape changes.
- **Server and client components:** `src/app/*` files are server components. `HomePage.tsx` and every component that uses hooks, event handlers or `window` start with `'use client'`. Keep `layout.tsx` and `page.tsx` free of hooks. Add new routes as `src/app/<route>/page.tsx`.
- **Hydration:** the page is prerendered at build time, so render output must not depend on the current time, `Math.random()` or `window`. Compute those in `useEffect` or in event handlers. See how `StayDetailsAndBooking.tsx` sets its default dates after mount.
- **State:** `HomePage.tsx` owns `savedSpots` (string names) and passes it down along with toggle and remove callbacks. There is no router, global store or persistence.
- **Styling:** use Tailwind utilities with CSS-variable colors, for example `bg-[var(--color-canvas)]` and `text-[var(--color-ink)]`. Add new colors as tokens in `src/app/globals.css` `@theme` instead of hard-coding hex values. The fonts are `font-display` (Bricolage Grotesque), `font-sans` (Plus Jakarta Sans) and `font-mono` (IBM Plex Mono). They're loaded by `next/font` in `layout.tsx` as `--font-bricolage`, `--font-jakarta` and `--font-plex-mono`, and mapped in an `@theme inline` block. Add a new font in both places.
- **Images:** they live in `public/images/` and are referenced as root-relative strings such as `'/images/...jpg'` in `propertyData.ts`. Render photos through `ResilientImage`, which is a plain `<img>` and not `next/image`.
- **Visual design:** follow `DESIGN.md` for colors, type, spacing, components and motion. Read it before you build or restyle UI.
- Components are named exports (`export function Hero`). `App` is the default export.
- The `@/*` path alias maps to `src/`, for example `@/components/HomePage`.
- Keep the `metadata` export in `src/app/layout.tsx` in sync with `metadata.json` when the property name or description changes.

## Environment

- `.env.example` documents `GEMINI_API_KEY` and `APP_URL`. AI Studio injects both at runtime. Locally, put them in `.env.local`, which is gitignored along with every `.env*` file except `.env.example`.
- Never commit real keys.

## Gotchas

- `@google/genai`, `express`, `dotenv` and `tsx` are leftovers from the AI Studio template. If you add server-side Gemini calls, use a Route Handler (`src/app/api/.../route.ts`) and read `process.env.GEMINI_API_KEY` there. Never expose the key to client components.
- The `clean` script uses `rm -rf`, which fails in plain Windows `cmd`. Use Git Bash or PowerShell's `Remove-Item`.
