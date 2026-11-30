# Sri Sai Hemanth Bollepalli · Portfolio

A light, editorial portfolio: six case studies in an asymmetric bento grid, a research index, an open source archive and a print-ready CV. Static export: no server, no runtime calls, no credentials.

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · Motion.

## Commands

```bash
npm install
```

```bash
npm run dev
```

Development server at http://localhost:3000.

```bash
npm run build
```

Production build, written to `out/` as static files.

```bash
npm run preview
```

Serves the built `out/` folder at http://localhost:4173.

```bash
npm run check
```

Type check, lint and build in one go. Requires Node 20.9 or newer.

## Where to edit

All copy and data live in `src/content`. Components only lay it out.

| To change | Edit |
| --- | --- |
| Name, email, hero, bio, education, stack | `src/content/profile.ts` |
| A case study (text, figures, limits, links) | one file per project in `src/content/projects/` |
| Order of the case studies | `src/content/projects/index.ts` |
| Archive rows | `src/content/archive.ts` |
| Publication, DOIs, current work, method notes | `src/content/research.ts` |
| Colours, type scale, radii, shadows | the `@theme` block in `src/app/globals.css` |
| Spring settings | `src/lib/motion.ts` |
| Command palette entries | `src/components/palette/commands.ts` |
| Social card | `scripts/build-og.mjs`, then `npm run og:build` |
| Paper figures | add to `media-src/figures/`, then `npm run figures:build` |

To add a case study, copy a file in `src/content/projects/`, give it a new `slug`, and add it to the list in `index.ts`. The card, the page at `/work/<slug>/`, the filter counts, the command palette and the sitemap pick it up.

## Structure

```
src/content/      typed copy and data (profile, projects, archive, research)
src/app/          layout, home, work/[slug], cv, sitemap, robots
src/components/   nav · hero · work (grid, card, filter) · charts · palette · sections · ui
src/lib/          motion tokens, asset paths, small helpers
```

## Pages

- `/` single scroll: hero, work, research, archive, about, contact
- `/work/<slug>/` one page per case study: problem, approach, results, limits
- `/cv/` prints to a clean document
- `/research/...` and `/engineering/` are forwarding pages for addresses from the previous version of the site

## Interaction and accessibility

- `Cmd+K` or `Ctrl+K` opens the command palette (a native `<dialog>`, so focus is trapped and Escape closes it). Arrow keys move, Enter selects.
- The domain filter and the stack tags filter the case studies; stack tags also filter the archive.
- `prefers-reduced-motion` turns off transforms, layout animation and the magnetic buttons. State changes become instant.
- Fonts are self-hosted through `next/font` (Geist, JetBrains Mono), so there is no font request to a third party.

## Deploying

The site is a static export. `.github/workflows/deploy.yml` builds it for GitHub Pages on a push to `main`, with `NEXT_PUBLIC_BASE_PATH` set to the repository name. For a root domain, leave `NEXT_PUBLIC_BASE_PATH` unset and set `NEXT_PUBLIC_SITE_URL` to the origin.

## Licences

Site code: unlicensed, all rights reserved. Geist and JetBrains Mono are under the SIL Open Font License 1.1 (`src/app/fonts/JetBrainsMono-LICENSE.txt`).
