# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start development server
pnpm build      # Production build
pnpm start      # Start production server
pnpm lint       # Run ESLint
```

No test framework is configured.

## Architecture

**Next.js 15 portfolio site** for a graphic designer (David Gonzalez). Content is in Spanish.

### App Router structure

- `app/page.tsx` — Home page: composes all section components in order (Navigation → Hero → Portfolio → Services → About → Contact → Footer)
- `app/proyectos/[slug]/page.tsx` — Project detail pages (currently: `enmarque`, `flyera`)
- `app/legal/page.tsx` — Privacy policy

### Component model

- Section components in `components/` are full-page sections rendered directly in `app/page.tsx`
- Interactive components use `"use client"` (navigation, hero, contact form); others are server components
- `components/ui/` contains shadcn/ui primitives — don't modify these directly; use shadcn CLI to add/update

### Styling

- Tailwind CSS with class-based dark mode (dark-first design)
- Color system defined as CSS HSL variables in `app/globals.css`: primary blue (`#1C56F6`), secondary lime (`#A5ED1B`), accent red (`#F53B17`), background dark (`#0D0D0D`)
- Fonts: Space Grotesk (`--font-space-grotesk`) for headings, Inter (`--font-inter`) for body — loaded in `app/layout.tsx`
- `lib/utils.ts` exports `cn()` (clsx + tailwind-merge) for conditional class names

### Key config notes

- `next.config.mjs` disables image optimization (`unoptimized: true`) — all images in `public/images/`
- TypeScript build errors are ignored in `next.config.mjs`
- Path alias `@/` maps to the project root
