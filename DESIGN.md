# DESIGN.md

The visual system for **Chaaya Neer**. It records what the code already does, so new UI looks like it belongs. Tokens live in `src/app/globals.css` under `@theme`. When this file and the code disagree, the code wins, and you should update this file.

## Direction

The palette comes from the cottage's gilded medallion logo: an oak-dark night with a warm amber glow, a polished gold face, and storybook accents from the painted cottage. Warm near-black surfaces carry the brand, gold marks every action, and cream paper holds the reading content. A cobalt accent, taken from the cottage roof, works like a field-guide label. The feel is confident and editorial rather than resort-glossy: big tight display headlines, small mono metadata, square-ish rounded cards and hairline borders, with no drop shadows.

## Color

Always reference colors by token through Tailwind's generated utilities, for example `bg-oak-deep`, `text-cobalt` or `border-hairline/50`. Don't write the long `bg-[var(--color-oak-deep)]` form, which the Tailwind extension flags. Don't add raw hex values to components.

| Token | Hex | Role |
|---|---|---|
| `--color-canvas` | `#fbf7ec` | Page background, input fill (warm cream) |
| `--color-surface` | `#ffffff` | Cards, panels, form container |
| `--color-surface-tint` | `#f4ecd6` | Alternate section background (Bhimtal guide), pale gold |
| `--color-parchment` | `#f8f2e2` | Middle stop of the image-fallback gradient |
| `--color-parchment-deep` | `#ecdfbf` | End stop of the image-fallback gradient |
| `--color-oak-deep` | `#1c1812` | Header, hero, footer, active tab pill, focus outline on light backgrounds |
| `--color-oak-mid` | `#2a251c` | Image placeholders on dark backgrounds |
| `--color-ink` | `#1d1a14` | Primary text and headings (the logo's lettering) |
| `--color-ink-secondary` | `#4a4336` | Body copy, inactive tabs |
| `--color-ink-muted` | `#6b6252` | Captions, helper text |
| `--color-hairline` | `#e6dcc4` | All borders and dividers on light backgrounds |
| `--color-gold` | `#e8c35a` | Primary CTAs, active tab on dark, eyebrows on dark, spec strip, focus outline on dark |
| `--color-gold-hover` | `#d9ae3f` | Hover state for gold |
| `--color-cobalt` | `#2a4f9e` | Eyebrows on light, numbers and prices, text links, disclosure toggles |
| `--color-cobalt-hover` | `#1f3d7d` | Hover state for cobalt |

Contrast (WCAG): ink on canvas 16.2:1, ink-secondary 9.1:1, ink-muted 5.6:1, cobalt 7.2:1, oak-deep on gold 10.4:1. Gold on canvas is only 1.6:1.

Usage rules:

- **Gold is for action, and only on oak or as a full band.** Text on gold is always `oak-deep`. Never put gold text on a light background, because its contrast is too low.
- **Cobalt is the light-surface accent.** Use it for small labels, numbers and links, never for large fills or primary buttons.
- **Text on oak** uses white at different opacities: `text-white` for headings, `/80` to `/85` for body, `/60` to `/75` for meta. Dividers on oak are `border-white/10` to `/15`, and translucent fills are `bg-white/8` to `/10`.
- **Errors** currently use Tailwind's `text-red-700`. Prefer that, or add a `--color-danger` token if errors spread further.
- One raw hex value remains: the lightbox overlay (`#120f0a/94`) in `SuiteShowcase.tsx`. Move it to a token if it spreads. The `ResilientImage` fallback gradient now uses `from-surface-tint via-parchment to-parchment-deep`.

## Typography

Fonts are self-hosted through `next/font/google` in `src/app/layout.tsx`, which exposes them as `--font-bricolage`, `--font-jakarta` and `--font-plex-mono`. An `@theme inline` block in `globals.css` maps those to the utilities below.

| Utility | Family | Use |
|---|---|---|
| `font-display` | Bricolage Grotesque (500–800) | `h1`–`h4` (applied in the base layer), wordmark, big stats, card titles |
| `font-sans` | Plus Jakarta Sans (400–700) | Default body, buttons, nav |
| `font-mono` | IBM Plex Mono (400–600) | Eyebrows, metadata, prices, distances, times, date inputs |

The type scale, as used in the code:

- **Hero h1:** `text-[clamp(2.4rem,4.3vw,3.7rem)] font-bold leading-[1.03] tracking-[-0.03em]`
- **Section h2:** `text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.06] tracking-tight`
- **Card or sub-heading:** `font-display text-xl` to `text-2xl font-bold`
- **Stat value:** `font-display text-2xl sm:text-[28px] font-extrabold leading-none tabular-nums`
- **Body:** `text-[15px] leading-relaxed`, or `leading-[1.65]` in the hero, in `ink-secondary`
- **Eyebrow:** `text-xs font-mono font-semibold`, cobalt on light and gold on dark. Separate segments with a slash inside `<span aria-hidden="true">/</span>`.
- **UI labels and buttons:** `text-xs` or `text-sm`, `font-semibold` or `font-bold`

More rules:

- Headings get `text-wrap: balance` automatically.
- Use `tabular-nums` for every number that sits in a column or changes, such as prices, counters and `01 / 04`.
- Cap line length with `max-w-[38ch]` to `max-w-[60ch]` on paragraphs.
- Avoid all-caps. Eyebrows get their label feel from the mono font, not from `uppercase`.

## Layout and spacing

- **Container:** `max-w-300 mx-auto px-5 sm:px-8` in every section, the header and the footer.
- **Section rhythm:** `py-16 lg:py-24`. Alternate backgrounds (canvas, then `surface-tint` with `border-y border-hairline`) to separate sections without heavy dividers.
- **Grid:** a 12-column grid at `lg`, with asymmetric splits such as 5/7 in the hero and 7/5 in the booking form. Content stacks to one column on mobile.
- **Section header pattern:** eyebrow, then h2, then a lead paragraph in a `max-w-2xl` block on the left, with controls such as tabs aligned to the bottom right (`lg:flex-row lg:items-end justify-between`).
- **Anchors:** sections carry `id`s that match the nav (`#top`, `#suite`, `#gallery`, `#attractions`, `#details`, `#reserve`) and `scroll-mt-16`, or `scroll-mt-24` for nested anchors, to clear the 64 px sticky header.
- **Breakpoints:** Tailwind defaults. `md` switches the nav to desktop, and `lg` switches to multi-column layouts.

## Shape, borders and depth

- **Radius scale:** `rounded-lg` for small buttons, tab pills and the inner icon button. `rounded-xl` for primary CTAs, inputs and tab tracks. `rounded-2xl` for image frames and cards. `rounded-3xl` for large form panels.
- **Borders:** cards have a 1 px `border-hairline`. Dark blocks use `border-white/12`.
- **No box shadows.** Show depth through borders, background contrast and a small hover lift (`hover:-translate-y-1`).
- **Images:** `object-cover` inside a fixed aspect ratio (`aspect-4/3` for cards, `aspect-16/10` for the hero). On hover, zoom the image inside its frame with `group-hover:scale-[1.04]`. Caption overlays use `bg-linear-to-t from-black/85 via-black/45 to-transparent`.

## Components

| Component | Recipe |
|---|---|
| **Primary button** | `inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-oak-deep bg-gold hover:bg-gold-hover rounded-xl`, with an optional trailing `ArrowUpRight` icon. The compact header version is `px-4 py-2 text-xs rounded-lg`. |
| **Secondary on dark** | `px-5 py-3.5 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-xl` |
| **Text link (light)** | `text-xs font-semibold text-cobalt hover:underline`, or `hover:text-cobalt-hover` |
| **Segmented tabs** | A track (`inline-flex gap-1 p-1 rounded-xl border`) containing `role="tab"` buttons (`px-3.5 py-2 text-xs font-bold rounded-lg`). The active state is a `motion.span` pill with a shared `layoutId` sliding behind the label. On dark, the pill is gold with oak text. On light, it's oak with white text. |
| **Card** | `bg-surface border border-hairline rounded-2xl overflow-hidden`: image on top, then a padded body with an eyebrow, title, summary, and actions in the footer. |
| **Spec strip** | A full-width gold band with a 2- or 4-column grid of mono label, big display value and small note. |
| **Input** | `h-11 px-3 text-sm bg-canvas border border-hairline rounded-xl focus:border-oak-deep focus:outline-none`. Use `font-mono tabular-nums` for dates and numbers, and `accent-oak-deep` for checkboxes. |
| **Field error** | `<p role="alert" className="mt-1.5 text-xs font-semibold text-red-700">`, directly under the field. |
| **Image** | Always render photos through `ResilientImage`, which falls back to a gradient tile with a `Mountain` icon and the title. |
| **Icons** | Use `lucide-react` at `w-4 h-4` inline or `w-5 h-5` standalone, with `aria-hidden="true"` when decorative. |

## Motion

The `motion` library (`motion/react`) handles animation. Keep it quick and purposeful:

- **Tab pills:** spring `{ type: 'spring', stiffness: 420, damping: 34 }` with `layoutId`.
- **Content swaps:** `AnimatePresence mode="wait"` with ease `[0.16, 1, 0.3, 1]`, 0.18 s for text panels (`opacity 0, y 6` to rest) and 0.28 s for hero images (`opacity 0.25, scale 1.02` to rest).
- **CSS transitions:** `transition-colors duration-150` for hover, `duration-200` to `300` for transforms.
- A global `prefers-reduced-motion` rule in `globals.css` cuts CSS animations to near zero. Motion's JS animations aren't covered, so keep them subtle or check `useReducedMotion` for anything larger.

## Accessibility

- **Focus rings** on every interactive element: `focus-visible:outline-2 focus-visible:outline-offset-2`, in gold on dark and `oak-deep` on light. Inputs instead change to an oak border on focus.
- **Touch targets** are at least 44 px; the mobile menu button is `w-11 h-11`.
- **Semantics:** use `role="tablist"`/`tab` with `aria-selected`; give the menu toggle `aria-expanded` and `aria-controls`; label navs with `aria-label`; hide decorative glyphs with `aria-hidden`.
- **Contrast:** keep body text at `ink-secondary` or darker on light backgrounds and at `white/75` or brighter on oak.

## Voice (UI copy)

The copy is warm, direct and specific, written like a host talking: "Wake up in the pines above Bhimtal, not another mall road." Use concrete details (150 Mbps fiber, 1,370 m, Kumaoni breakfast) instead of adjectives. CTAs are verbs plus an outcome ("Estimate Your Trip", "Lock Your Dates"). All copy lives in `src/data/propertyData.ts`.
