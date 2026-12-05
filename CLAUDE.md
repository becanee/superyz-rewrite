# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

Next.js 16 (App Router) + React 19 + TypeScript 5 + Tailwind CSS 4 + `motion` (Framer Motion's successor, imported from `motion/react`). Package manager is **bun 1.4.5**, so use `bun` / `bunx` rather than npm/yarn/pnpm.

This is a single-page marketing site for **superYZ**, a web-profile service for Indonesian personal brands, UMKM, and local businesses. All copy is Indonesian.

## Commands

```bash
bun install          # install dependencies
bun run dev          # dev server at http://localhost:3000 (Turbopack)
bun run build        # production build (also runs TypeScript)
bun run start        # serve the production build
bunx tsc --noEmit    # type-check only
```

No test runner, linter, or formatter is configured. Do not add one unsolicited.

When verifying changes, prefer building then `bun run start` and checking the real page: much of this UI only exists client-side (scroll reveals, navbar state, accordion, specimen picker).

## Read DESIGN.md before touching UI

[DESIGN.md](DESIGN.md) is the design direction for this site and is required input for any visual work: palette, the "measure rule" motif, the declared dials (ENERGY 2 / RHYTHM 3 / MOTION 2), the per-section rhythm, and the honesty rules (no invented testimonials, statistics, or contact details). UI changes that contradict it are regressions.

## Architecture

Everything lives in [src/components/site/](src/components/site/) except the route shell in [src/app/](src/app/).

- **`src/app/page.tsx`** is only a composition list. `<Navbar />` is mounted here (it is `fixed`, not part of the Hero) and the sections follow in narrative order: Hero, Marquee (audience strip), Layanan, Kenapa, Contoh, Proses, Harga, FAQ, Kontak, Footer.
- **`Section.tsx`** is the shared frame:
  - `Section` renders `<section>` + `.site-container`, with `tone="paper" | "dark"` driving the alternating canvas, and a `decor` prop rendered as a **sibling before** the `relative` container. That ordering is deliberate: decoration paints behind content. Putting glows inside the container made them cover cards.
  - `MeasureRule` is the site's identity motif (accent tick + label + hairline + mono index).
  - `SectionIntro` takes `index`, `eyebrow`, `title`, `lead`, `tone`, and `layout` (`split` | `stack` | `narrow`). Sections pass explicit `<br />` line breaks in titles to control the editorial wrap; `text-balance` alone does not reproduce the intended breaks.
- **`motion.tsx`** holds the shared, reusable primitives: `Reveal`, `RevealGroup`/`RevealItem`, `HoverLift`, `DrawRule`, `SpotlightCard`. `Reveal` uses `viewport={{ once: false }}` on purpose: blocks replay their entrance every time they re-enter the reading band, scrolling down or up. Every primitive is a no-op under `prefers-reduced-motion`. Section-specific choreography stays local to its component (Hero's per-line rise, `Contoh`'s `AnimatePresence` stage swap, `FAQ`'s height accordion, the navbar's `layoutId` pill); add a *shared* primitive here rather than copying one between sections.
- **`Proses.tsx` is the one client component with its own scroll wiring** (`useScroll` on its timeline ref) because the 4-step rail draws along scroll progress. Keep that local; do not move it into `motion.tsx`.
- **`Navbar.tsx`** is one designed component with two states: a floating pill at rest, full-bleed with a hairline + glass once `scrollY > 48`. It also owns the reading-progress line, the IntersectionObserver that marks the active anchor, and the mobile full-screen panel (labelled "Menu", Escape closes it, focus returns to the trigger, body scroll locked). Its internal layout is a `1fr auto 1fr` grid so the nav is optically centred; avoid reintroducing `justify-between` there.
- **`icons.tsx`** holds hand-drawn inline SVG icons. Size comes from the caller's `className`; the components append `size-4`-style defaults with a join, because an injected `className` used to overwrite the size class and icons blew up to full width.
- **`contact.ts`** holds `CONTACT`. `whatsapp` is intentionally `""`: no real number exists, so the form composes a message and copies it, with a selected textarea fallback when the Clipboard API is blocked. Setting `whatsapp` to a number (e.g. `"6281234567890"`) switches the form to a `wa.me` deep link. Do not invent a number.
- **`MockBrowser.tsx`** renders the specimen wireframes used by "Contoh". They are labelled mockups of design direction, not client work; keep that caveat in the lede.

## Styling conventions

[src/app/globals.css](src/app/globals.css) owns the tokens (`--paper`, `--ink`, `--line`, `--accent`, `--night`, …) and the shared primitives: `.site-container` (1200px), `.site-section` (vertical rhythm), `.tone-dark` (scoping for dark surfaces, focus rings, `.surface`), `.index-num` (mono tabular numerals), `.surface`. Use these rather than re-deriving widths and paddings per component.

- Tailwind v4 is wired through **Turbopack**, not PostCSS: [next.config.ts](next.config.ts) runs `*.css` through `@tailwindcss/turbopack`. There is no `postcss.config.*`.
- `layout.tsx` uses the generated global `LayoutProps<"/">` type; route types come from `.next/types`, so run a build/dev once before type-checking a fresh clone.
- `next-env.d.ts` and `*.tsbuildinfo` are gitignored and regenerated.
- Scrollbars are hidden globally (`scrollbar-width: none`) because this is one long editorial page; the page still scrolls.
- Focus rings are defined once in `globals.css` (`:focus-visible`), with an accent variant inside `.tone-dark`. Do not add `outline: none` locally.

## Non-obvious gotchas

- **Prices are duplicated in three files**: [Harga.tsx](src/components/site/Harga.tsx) (plan data), [contact.ts](src/components/site/contact.ts) (select options), and [Hero.tsx](src/components/site/Hero.tsx) ("Mulai dari Rp200rb"). Change all three together.
- **Anchor targets must exist**. Every navbar/footer link points at `#layanan`, `#contoh`, `#proses`, `#harga`, `#faq`, `#kontak`; those ids live on the corresponding section roots. Renaming a section id breaks navigation silently.
- **Scroll offset.** Every anchored section carries `scroll-mt-24` to clear the fixed navbar, and the Hero reserves top space with `pt-32 sm:pt-36` inside a `min-h-[100svh]` block. Changing the navbar height means revisiting both.
- **`public/` is leftover `create-next-app` assets** (`next.svg`, `vercel.svg`, `globe.svg`, `file.svg`, `window.svg`) and nothing in `src/` references them. Safe to delete when cleaning up.
- **README.md is stale and misleading.** It describes a different structure (`src/content/*`, `src/lib`, `src/components/{layout,sections,shared,ui}`, `docs/`) that does not exist, a `.env.local` contract that is not used, and performance/browser claims (e.g. "no backdrop-blur") that the current code contradicts. Trust the code and this file over the README.
- **`AGENTS.md` is generated by `next dev`**; it only contains Next.js's own agent notices and is re-created if removed.
- **Scratch folders are not committed.** `.antislop-pixel/` (pixel-clone captures, diffs, and the Playwright verification scripts) is gitignored and often absent; never import from it in application code. `tsconfig.tsbuildinfo` is a generated cache.
