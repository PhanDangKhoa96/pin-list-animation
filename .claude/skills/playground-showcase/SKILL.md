---
name: playground-showcase
description: Use when adding a new playground experiment, editing an existing showcase in app/playground, or moving the playground into the remade portfolio. Covers the /new-showcase scaffold, data entry, video/thumbnail assets, and showcase code conventions.
---

# Playground Showcase

The Playground (`app/playground`) is the part of the portfolio that **is kept** through the remake. Treat it as a stable module. Keep changes additive and don't restyle existing showcases unless asked.

## Anatomy

| File | Role |
|---|---|
| `_data/index.ts` | `playgroundCards` array (newest first). Drives the index grid, slugs, metadata, prev/next. |
| `_components/Showcases/<Name>.tsx` | The experiment itself. A self-contained `"use client"` component. |
| `_components/RenderShowcase.tsx` | Maps `filename`s to components, each loaded with `next/dynamic` so a showcase ships only on its own page. |
| `_components/PlaygroundCard.tsx` | Masonry card that plays the video on hover. A plain click opens the viewer; Cmd/Ctrl/middle click opens the card's address in a new tab to the detail page. |
| `_components/ViewerDialog.tsx`, `ShowcaseContent.tsx`, `_lib/viewer.ts`, `_lib/cardUrl.ts`, `_hooks/useCardInUrl.ts` | The viewer, opened by the URL (`/playground/<slug>`, so an open card can be shared; `PlaygroundGrid` reads it through `useCardInUrl`, and `useLandingCard` morphs a landed card open once the grid has shown it): a native `<dialog>` that morphs out of the card (`layoutId`). External cards (`externalLink`) fill 95% of the screen with their demo in an iframe; internal cards render their showcase on a dark stage 600px wide, as on the old detail page. |
| `layout.tsx`, `page.tsx`, `[slug]/page.tsx`, `_components/PlaygroundPage.tsx` | The grid (`PlaygroundPage`) is rendered by `layout.tsx` so it stays mounted when a card's path is pushed; both pages render nothing and only carry metadata. `/playground/<slug>` is the playground with that card open. Don't wrap the layout in `TransitionWrapper` (it remounts on every path change). Slug = `slugify(title)`; every card, external ones included. |

## Adding a showcase

1. Scaffold it with `/new-showcase My Effect` (add a URL after the title for an external demo). It creates `Showcases/MyEffect.tsx`, registers it in `RenderShowcase.tsx`, and prepends an entry to `_data/index.ts`.
2. Fix the generated data entry if needed:
   - `date` uses the "Month YYYY" format (newer entries use the short "May 2026" form, which is fine)
   - `videoPath` and `fallbackImgUrl` are **ImageKit paths** (`/playground/<kebab>.mov`, `/playground/thumbnails/<kebab>.png`). The files are uploaded to ImageKit, not stored in `public/`.
   - `aspectThumbnail`: `"16/9"` by default
   - External demos: add `externalLink: "https://..."` and point `filename` at any existing component (it isn't rendered)
3. Build the effect inside the scaffolded `<article>`. Keep the stage container: `min-h-96 sm:aspect-video sm:min-h-0`.
4. Run `pnpm dev`, open `/playground/<slug>`, and check the effect at mobile and desktop widths.

## Showcase code conventions

Match the existing showcases (see `CardClipPathHover.tsx` and `InteractiveBars.tsx`):

- `"use client"` at the top, one default export, and no imports from other showcases.
- Put tunable values in `SCREAMING_CASE` constants at the top of the file (`COLUMNS`, `INTENSITY`, `MAX_DISTANCE`).
- No comments (`local/no-comments` lint). Split a long file into named components and hooks instead of section banners.
- Motion: use `motion/react` motion values (`useMotionValue`, `useTransform`, `useSpring`) for pointer-driven effects, so you don't re-render on every frame. Use GSAP with `useGSAP` when you need timelines.
- Use `cn()` for conditional classes.
- Add a `useReducedMotion()` fallback for large or continuous movement.
- Clean up listeners, RAF loops, and GSAP contexts on unmount.
- Load `web-animation-design` before you tune easing or timing.

## Shared dependencies

The playground imports these from outside its folder. Each one must keep working, or be moved along with the playground:
- `@/lib/cn`, `@/lib/slugify`, `@/lib/calculate-percentage`
- `CustomVideo`, `Slider` and the four `Icons/*` now live inside `app/playground/_components/`, since only the playground uses them
- Legacy tokens and keyframes in `styles/globals.css` (listed in `design/design-tokens.md` → project-specific roles)

## Porting the playground into the new site

When the new layout lands, the playground should move with as few edits as possible:

- Keep the route at `/playground` and `/playground/[slug]`. Slugs are public URLs, so don't change titles of existing cards.
- If the shared dependencies above get replaced in the remake, either keep them or swap them for the new equivalents in one pass, then grep to confirm:
  ```bash
  grep -rhoE "from ['\"]@/[^'\"]+['\"]" app/playground | sort -u
  ```
- Keep the `@theme` tokens the showcases use, or alias them to the new tokens.
