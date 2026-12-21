# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # dev server on :3000 (Turbopack)
npm run build    # production build, the real typecheck
npm run start    # serve the production build
npm run lint     # eslint via next/core-web-vitals + next/typescript
```

There is no test framework. Verify with `npm run build` and by loading the page on desktop and mobile.

## What this is

A single-page marketing site for **HIGH Development** (`high-development.com.br`). Next.js 15 App Router, React 19, TypeScript strict, Tailwind v4. All copy is hardcoded pt-BR at the top of each section component. No CMS, API route or database.

## Design

Redesigned in December 2026 with [somospiq.com](https://somospiq.com/) as the reference the owner asked to follow: lots of air, one idea per screen, thin and heavy type mixed. The colors stay HIGH's own, at the owner's request. Follow its approach, do not copy its assets.

- **Type:** one family, Archivo, loaded with the `wdth` axis. `.larga` (125% width, weight 300) is the headline voice, with the key words in `<strong>` (800). `.alta` (62% width) is only for the HIGH wordmark.
- **Color:** the brand palette, `ink` #08090A, `surface`, `paper` #F2F4F5, `lime` #C9F24D and `lime-soft`, in `@theme` ([globals.css](src/app/globals.css)). Ink dominates; the solutions block is the one light section, and full lime appears in the statement curtain, the featured plan and the contact block. No gradients or glow.
- **Art:** ink and lime drawings in [HeroArt.tsx](src/components/landing/HeroArt.tsx): a tangle that becomes a straight line (the problem, solved) and the brand H. Do not put project screenshots or team photos inside headlines; the owner rejected both.
- **Motion:** hero lines rise from a mask, a lime curtain crosses the statement, projects ride between the stems of an H, blocks enter with a curved top (`.curva`), the footer wordmark grows. No generic fade-in reveals.

## Architecture

[page.tsx](src/app/page.tsx) lists the sections from [src/components/landing/](src/components/landing/).

- [site.ts](src/lib/site.ts): contacts, `whatsappLink()` and `navLinks` (shared by header and footer; each href must match a section `id`).
- [projects.ts](src/lib/projects.ts): the projects. Entries with `shots` have screenshots and a detail dialog; without them they render as a name poster.
- [useScrollFrame.ts](src/lib/useScrollFrame.ts): the only scroll listener helper, one call per frame and only near the viewport. Its callback must be stable.
- `StatementSection` and `ProjectsSection` are pinned. They carry `data-pular-na-navegacao` so `SmoothScroll` (Lenis) collapses them while an anchor link glides past.
- `body` uses `overflow-x: clip`, not `hidden`: `hidden` would break `position: sticky`.
- The contact form has no backend. It builds a message and opens WhatsApp.

## Content rules

- Real data from the company: more than 1.000 active users across the 3 systems, 3 products in production, applications delivered in less than 7 days. Express timeframes **in days**, never weeks or months.
- The three sites are **demonstration projects**, not clients. Screenshots in `public/portfolio/` had name, logo, address, phone and reviews replaced by "Sua Marca". Never publish the real names, and keep the "demonstrativo" label.
- The restaurant project uses a CC BY 4.0 3D model: its credit line must stay.
- The previous testimonials were invented people and were removed. Only add real ones.

### Still owed by the company

- Real screenshots of Sustentare (shows as a name poster until then). Onde morar was removed from the list for now, at the user's request.
- Real testimonials, LinkedIn URL, CNPJ, privacy policy.
- Confirmation of claims carried over from the previous version: LGPD and segregated environments, IP from the first commit, 90-day guarantee, "Mais contratado", reply within 1 business day, NDA.
- `public/logo-high.png` backs the Open Graph image but is a 2.7 MB square; link previews want 1200×630.
