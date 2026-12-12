# AGENTS.md

Guidance for AI coding agents working in this repository. `CLAUDE.md` and `GEMINI.md` import this file, so keep shared instructions here.

## Project

**Chaaya Neer: A-Frame Attic Cottage in Bhimtal** is a single-page marketing and booking-enquiry site for an A-frame attic cottage in Nishola, Bhimtal (Bhowali Range), Uttarakhand. The address, plus code and tagline live in `LOCATION` in `propertyData.ts`. It was scaffolded in Google AI Studio as a Vite app and has since moved to **Next.js (App Router)**. The page is prerendered statically at build time and then hydrated. Everything interactive runs on the client. There is no backend or API route. The enquiry form validates input on the client, then opens a prefilled `mailto:` draft in the guest's mail app; the site itself sends nothing.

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
npm run build      # static export to out/ (output: 'export')
npm run preview    # serve out/ on http://localhost:3000
npm run lint       # type-check only (tsc --noEmit); there is no ESLint
npm test           # Vitest, once (npm run test:watch to re-run on save)
```

Run `npm run lint`, `npm test` and `npm run build` before you finish a change. In CI, `lint` and `test` run as separate jobs in parallel, and `build` (then `deploy`) only starts when both pass.

## Tests

- Vitest (`vitest.config.ts`). Tests sit next to the code as `*.test.ts` / `*.test.tsx` under `src/`.
- Pure logic runs in Node. Component tests start with `// @vitest-environment jsdom` and use Testing Library (`@testing-library/react`, `@testing-library/user-event`).
- Keep logic testable by putting it in `src/lib/` (see `enquiry.ts`, used by `EnquiryForm.tsx`). Browser navigation goes through `navigateTo()` in `src/lib/navigate.ts` so tests can `vi.mock` it; jsdom can't navigate.

## Layout

```
next.config.ts              Next.js config: static export, basePath from PAGES_BASE_PATH
.github/workflows/nextjs.yml  Builds on PRs; deploys out/ to GitHub Pages from main
docs/*.md                   Guest-facing reference docs (UPPERCASE names, hand-written from the site content; update when it changes)
src/lib/assetPath.ts        Prefixes public/ URLs with the base path
src/lib/contactLinks.ts     WhatsApp, Gmail and mailto: link builders
src/lib/enquiry.ts          Enquiry form logic: Aadhaar formatting, validation, email draft
src/lib/navigate.ts         navigateTo(): window.location wrapper, mocked in tests
vitest.config.ts            Test runner config
postcss.config.mjs          Tailwind v4 PostCSS plugin
public/images/suite/         Real photos of the suite (resized to ≤1600 px, metadata stripped)
public/images/attractions/   Photos of nearby attractions
public/images/social/        Social assets (Instagram QR code, used in the footer via INSTAGRAM)
src/app/layout.tsx          Root layout: <html>, next/font setup, SEO/OG metadata
src/app/page.tsx            Route "/" (server component) that renders <HomePage />
src/app/globals.css         Tailwind import, @theme design tokens, base styles
src/app/icon.jpeg           Favicon (Next.js file convention, auto-linked in <head>)
src/app/apple-icon.jpeg     iOS home-screen icon (same logo)
src/data/propertyData.ts    All content (types, gallery, room tabs, attractions, itinerary, Airbnb listings, enquiry copy)
src/components/
  HomePage.tsx              Client boundary: page composition + shared "saved spots" state
  Header.tsx, Footer.tsx
  Hero.tsx
  SuiteShowcase.tsx         Gallery + room tabs
  StayPromise.tsx           "Work in Peace, Eat Healthy, Relax in Nature!" band (#promise); copy in STAY_PROMISE
  BhimtalGuide.tsx          Attractions (category filter, save/unsave spots)
  StayDetailsAndBooking.tsx Guest reviews, Airbnb aside, getting here, house basics
  LongStayOffer.tsx         Long-stay discount panel (#long-stay), above the enquiry form; copy in LONG_STAY_OFFER
  EnquiryForm.tsx           Direct-booking enquiry (#reserve): form + aside listing the details needed; validates, then opens a mailto: draft to HOSTS.email
  AirbnbEmbed.tsx           <aside> card with Airbnb listing widgets side by side (SDK loaded after mount); data in AIRBNB_LISTINGS + AIRBNB_ASIDE
  ResilientImage.tsx        <img> with a styled fallback when loading fails
```

## Conventions

- **Content lives in `src/data/propertyData.ts`.** Edit copy, prices, attractions and images there, not inline in components. Add or extend the exported interfaces when the shape changes.
- **Server and client components:** `src/app/*` files are server components. `HomePage.tsx` and every component that uses hooks, event handlers or `window` start with `'use client'`. Keep `layout.tsx` and `page.tsx` free of hooks. Add new routes as `src/app/<route>/page.tsx`.
- **Hydration:** the page is prerendered at build time, so render output must not depend on the current time, `Math.random()` or `window`. Compute those in `useEffect` or in event handlers. See how `AirbnbEmbed.tsx` adds Airbnb's script after mount.
- **State:** `HomePage.tsx` owns `savedSpots` (string names) and passes it to `BhimtalGuide` with a toggle callback and to the enquiry form, which adds the list to the email. There is no router, global store or persistence.
- **Styling:** use the Tailwind utilities generated from the theme tokens, for example `bg-canvas`, `text-ink` and `max-w-300`. Prefer the canonical class the Tailwind extension suggests over arbitrary values such as `bg-[var(--color-canvas)]` or `max-w-[1200px]`. Add new colors as tokens in `src/app/globals.css` `@theme` instead of hard-coding hex values. The fonts are `font-display` (Bricolage Grotesque), `font-sans` (Plus Jakarta Sans) and `font-mono` (IBM Plex Mono). They're loaded by `next/font` in `layout.tsx` as `--font-bricolage`, `--font-jakarta` and `--font-plex-mono`, and mapped in an `@theme inline` block. Add a new font in both places.
- **Images:** they live in `public/images/` and are referenced as root-relative strings such as `'/images/...jpg'` in `propertyData.ts`. Render photos through `ResilientImage`, which is a plain `<img>` and not `next/image`. **Wrap every `public/` URL in `assetPath()`** (see `PROPERTY_IMAGES`). The site deploys to GitHub Pages under `/chaaya-neer/`, and Next.js doesn't prefix raw `<img src>` strings, so an unwrapped `/images/...` path 404s in production.
- **Visual design:** follow `DESIGN.md` for colors, type, spacing, components and motion. Read it before you build or restyle UI.
- **Contact links:** phone numbers open a WhatsApp chat and emails open Gmail compose, both in a new tab. Build them with `whatsappUrl()`, `gmailComposeUrl()` and `NEW_TAB` from `src/lib/contactLinks.ts`, not with `tel:` or `mailto:`. The one exception is the enquiry form's "Compose Email" button, which uses `mailtoUrl()` so the draft arrives prefilled. Contact details live in `HOSTS` and `DEVELOPER` in `propertyData.ts`.
- Components are named exports (`export function Hero`). `App` is the default export.
- The `@/*` path alias maps to `src/`, for example `@/components/HomePage`.
- Keep the `metadata` export in `src/app/layout.tsx` in sync with `metadata.json` when the property name or description changes.

## Environment

- `.env.example` documents `GEMINI_API_KEY` and `APP_URL`. AI Studio injects both at runtime. Locally, put them in `.env.local`, which is gitignored along with every `.env*` file except `.env.example`.
- Never commit real keys.

## Deployment

- GitHub Pages, via `.github/workflows/nextjs.yml`. A push to `main` builds and deploys. A pull request only builds.
- The site is a static export, so there are no API routes, server actions, middleware or `next start`. If you need any of those, you have to move to another host first.
- Don't put `static_site_generator: next` back into the `configure-pages` step. It generates a CommonJS `next.config.js` that crashes the build under `"type": "module"`. The workflow passes `PAGES_BASE_PATH` itself.
- To reproduce the CI build locally, run `PAGES_BASE_PATH=/chaaya-neer npm run build`. In Git Bash, prefix it with `MSYS_NO_PATHCONV=1`, or the path gets rewritten.

## Gotchas

- `@google/genai`, `express`, `dotenv` and `tsx` are leftovers from the AI Studio template. A static GitHub Pages site can't keep a secret. Server-side Gemini calls need a backend, such as a separate serverless function, or a move off static export to a host that runs Next.js Route Handlers. Never put `GEMINI_API_KEY` in client code or in a `NEXT_PUBLIC_*` variable.
- The `clean` script uses `rm -rf`, which fails in plain Windows `cmd`. Use Git Bash or PowerShell's `Remove-Item`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
