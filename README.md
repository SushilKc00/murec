# Murec — Redesign

A modern, premium redesign of the [Murec](https://murec.com) homepage, built as part of a frontend developer assignment. Content is sourced from the official Murec website (Madhusudan Urban Real Estate Collection); the visual design direction is inspired by [Timeless](https://timeless.club/en).

**Live demo:** https://steady-boba-a43fe1.netlify.app
**Repository:** https://github.com/SushilKc00/murec

---

## Assignment brief

- Use the text, images, and content from the Murec website as-is.
- Design a fresh, modern UI inspired by the design language of Timeless (not a clone).
- Reflect Timeless's premium feel through layout, spacing, typography, and animation.
- Keep the site fully responsive across desktop, tablet, and mobile.

## Approach

Timeless communicates luxury through restraint rather than density: a dark, warm palette, generous negative space, editorial serif typography, thin gold hairline accents, and slow, deliberate motion rather than flashy effects. I carried that same language over to Murec's content — a luxury real-estate brand with its own multi-decade legacy — using an ink / paper / brass / moss color system throughout instead of Timeless's exact palette, so the result reads as its own identity rather than a reskin.

Every section reuses a small, consistent set of visual motifs (hairline dividers, bordered frames, corner accents, word-by-word headline reveals) so the site feels like one designed system end to end, rather than each section trying a different idea.

## Tech stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animation and scroll-triggered reveals

## Getting started

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# build for production
npm run build

# preview the production build locally
npm run preview
```

The app runs at `http://localhost:5173` by default.

## Project structure

```
src/
  components/
    common/        # shared building blocks (Reveal, Eyebrow, SectionHeading, etc.)
    ui/             # base UI primitives (Button, etc.)
  pages/
    home/
      homePageData.ts   # Murec content, structured per section
      sections/          # Hero, Legacy, Associations, Contact, Footer, etc.
```

Content is kept separate from markup in `homePageData.ts` so sections stay easy to read and content can be updated without touching component logic.

## Notes on technical decisions

- **No `react-router-dom`.** This is a single, self-contained homepage redesign with no additional routes, so a router would be unused overhead. If the project grows to multiple pages, routing is the first thing I'd add.
- **`<a>` tags instead of `Link`.** Since there's no router in this project, `Link` isn't available — plain anchor tags are the correct and only choice here, not a shortcut. In a multi-page app with `react-router-dom` installed, internal navigation would use `Link` instead.
- **Animation is intentionally restrained.** Motion is used to support hierarchy and guide attention on scroll (fade/slide reveals, a couple of interactive micro-details), not as decoration — most transitions are short (0.3–0.9s) and each plays once rather than looping.

## Responsiveness

Layouts are built mobile-first with Tailwind breakpoints (`md`, `lg`) and tested across common desktop, tablet, and mobile widths. Multi-column sections collapse to single-column stacks below `md`, and typography scales with `clamp()` rather than fixed breakpoints where it matters most (hero headline, section titles).