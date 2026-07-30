# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # dev server on :3000 (Turbopack)
npm run build    # production build — the only real typecheck (tsconfig has noEmit)
npm run start    # serve the production build
npm run lint     # eslint via next/core-web-vitals + next/typescript
```

There is no test framework, test runner, or test file in this repo. Verify changes with `npm run build` and by loading the page.

## What this is

A single-page marketing site for **HIGH Development** (`high-development.com.br`). Next.js 15 App Router, React 19, TypeScript strict. Dark theme, lime accent — one visual mode only.

All copy is hardcoded **Portuguese (pt-BR)** in arrays at the top of each section component. There is no CMS, API route, database, or data-fetching layer.

## The design is the spec

`Landing high technology design.zip` in the repo root holds the source design (`HIGH Landing.dc.html` — a single HTML file with inline styles plus a `<script>` describing behavior). It is **untracked on purpose** — a local working file, so it may be absent in a fresh clone. The current landing is a deliberate 1:1 reproduction of it: **exact px, `clamp()`, and rgba values from the design are preserved as Tailwind arbitrary values rather than rounded to Tailwind's scale.** When changing layout or spacing, check the design file first — a value that looks like a typo (`text-[14.5px]`, `border-white/9`) is almost always intentional.

Three deliberate deviations from that file, all load-bearing:

1. **`overflow-x: clip`, not `hidden`** — on `body` ([globals.css](src/app/globals.css)) and the page wrapper ([page.tsx](src/app/page.tsx)). The design used `overflow: hidden`, which makes the element a scroll container and silently breaks the sticky header. Do not "fix" this back.
2. **Scroll-reveal has a fallback** — see below.
3. **Contacts are real** — the design shipped fictional ones. See "Fictional content" below.

## Architecture

[src/app/page.tsx](src/app/page.tsx) is the whole site: a wrapper div (page radial gradient + pulsing glow blob) containing 12 components from [src/components/landing/](src/components/landing/) in fixed order — `SiteHeader`, `HeroSection`, `StatsStrip`, `SolutionsSection`, `MethodSection`, `CasesSection`, `TechMarquee`, `TestimonialsSection`, `PlansSection`, `FaqSection`, `DiagnosticSection`, `SiteFooter`, plus `RevealOnView`.

**Anchor coupling.** `SiteHeader` and `SiteFooter` each hold their own `navLinks` array pointing at `#servicos`, `#metodo`, `#cases`, `#modelos`, `#faq`, `#diagnostico`, `#topo`. Sections carry those `id`s with `scroll-mt-[90px]`. Renaming a section means editing the `id` **and both** nav arrays — nothing links them.

**Server by default.** Only three components are `"use client"`, each for one specific reason: `SiteHeader` (scroll state at `scrollY > 24`), `StatsStrip` (counter animation), `DiagnosticSection` (form state). `RevealOnView` is a client island that renders `null`.

**The form has no backend.** `DiagnosticSection` submit calls `preventDefault()` and flips to a success card. Nothing is sent anywhere — that is what the design does. Wiring it up is a real feature, not a fix.

## Styling

Tailwind **v4** only — `@theme` in [src/app/globals.css](src/app/globals.css) is the single source of truth. The legacy `tailwind.config.js` was deleted; don't reintroduce one.

Tokens: `ink` / `surface-1..6` / `surface-input` for backgrounds, `accent` (`#c9f24d`) + `accent-hover`, and an 11-step text scale (`fg`, `fg-quote`, `fg-chip`, `fg-body`, `fg-list`, `fg-tag`, `fg-nav`, `fg-muted`, `fg-marquee`, `fg-meta`, `fg-faint`). Fonts: `font-display` (Space Grotesk) for headings and numerals, `font-sans` (DM Sans) for body — both variable fonts loaded via `next/font` with no explicit `weight`.

Dark-only: there is no `.dark` variant and no theme toggle. Don't add `dark:` utilities — they'd be dead code.

## Animation

Five keyframes live in `globals.css`: `rv` (reveal-up), `floaty`, `pulseGlow`, `drift` (marquee), `blink`. One-off usages are arbitrary values in markup (`animate-[floaty_11s_ease-in-out_infinite]`).

Reveals use two classes, both reading `--rv-dur` / `--rv-cover` set inline per element to reproduce the design's per-card stagger:

- **`.rv-load`** — plays once on load (hero only).
- **`.rv-view`** — native CSS scroll-driven animation via `animation-timeline: view()`. Inside `@supports not (animation-timeline: view())` it degrades to an opacity/transform transition gated on `[data-visible="true"]`, which [RevealOnView.tsx](src/components/landing/RevealOnView.tsx) sets with an IntersectionObserver. That component early-returns on Chrome/Edge, where the CSS handles everything. **If you add a `.rv-view` element it is invisible in Safari/Firefox until `RevealOnView` observes it** — keep that component mounted in `page.tsx`.

`prefers-reduced-motion` neutralizes the reveals and pauses the infinite decorative animations.

## Content and contacts

[src/lib/site.ts](src/lib/site.ts) holds every real brand/contact value (`SITE`). [src/lib/utils.ts](src/lib/utils.ts) keeps `cn()` and derives `OPEN_GRAPH` / `getMetadata()` from `SITE`. Change contacts there, never inline in a component.

One open TODO in `site.ts`: `linkedin` is `"#"` — the real URL is unknown, so that footer link goes nowhere.

**Real data, one exception.** The stats (`50` usuários ativos, `3` produtos em produção, `14 dias` tempo médio de entrega) and the three cases (Onde morar, Easy Ticket, Sustentare) are real, supplied by the user. All timeframes are expressed **in days, never weeks or months** — that is an explicit preference, so `dias 1–14` rather than `semana 1–2`. The one exception is `"Mensal"` on the Squad card, kept deliberately because it is a billing cadence rather than a duration.

The exception is **[TestimonialsSection.tsx](src/components/landing/TestimonialsSection.tsx): all three testimonials are still mock** — Marina Vasques, Rafael Kimura and Aline Duarte do not exist, nor do their companies. Kept as placeholders at the user's explicit request. Replace before production and never cite them as facts about the company.

Several claims in `FaqSection`, `MethodSection` and `PlansSection` came from the design rather than from the company and are pending confirmation — LGPD/segregated environments, "IP yours from the first commit", "90-day guarantee", the "Mais contratado" badge. See `CONTEUDO-PENDENTE.md`.

## Images

All eight images are remote `picsum.photos` grayscale placeholders with stable seeds (`high-op-center`, `high-workshop`, `high-onde-morar`, `high-easy-ticket`, `high-sustentare`, `high-p1..3`), rendered with `next/image` `fill` + `object-cover`. `picsum.photos` is the only entry in `images.remotePatterns` ([next.config.ts](next.config.ts)); add a host there before using it. Real screenshots of the three products are the biggest open visual gap.

The favicon is [src/app/icon.svg](src/app/icon.svg) — a white H on a dark rounded square, drawn as three `<rect>`s so it needs no webfont. Next's file convention picks it up; there is no `<link rel="icon">` to maintain by hand.

`public/logo-high.png` backs the Open Graph image. It is a 3375×3375, 2.7 MB square copied from `src/assets/` — functional but oversized and the wrong aspect ratio for link previews, which want 1200×630. A generated `opengraph-image.tsx` via `next/og` would be the better fix.

## Repo notes

`cache/` contains committed npm content-addressable cache blobs. It is not part of the app; ignore it.

The dependency tree is deliberately minimal: runtime is `next`, `react`, `react-dom`, `clsx`, `tailwind-merge`, `postcss`, `autoprefixer` — nothing else. The previous design's Radix, shadcn, aceternity, `motion`, `ogl` and `lucide-react` packages were all removed once unused. **There is no component library and no icon package.** The one SVG on the page (the header's mobile menu button) is inline. Before adding a dependency for a UI primitive, check whether plain markup plus the existing tokens covers it — `FaqSection` uses native `<details>` and a CSS `[open]` selector instead of an accordion library.

`CONTEUDO-PENDENTE.md` tracks the content still owed by the user. Keep it current when data lands.
