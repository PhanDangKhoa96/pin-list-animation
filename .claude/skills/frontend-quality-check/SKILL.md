---
name: frontend-quality-check
description: Use before claiming any UI or frontend work in this portfolio is done. Runs lint, typecheck, and build, then checks responsiveness, accessibility, motion, and performance against a concrete checklist.
---

# Frontend Quality Check

Report the actual results. If something fails, say so and show the output.

## 1. Automated

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

All three must pass. A build warning about a page you touched counts as a failure to fix.

## 2. Visual (run `pnpm dev` and look)

Use the browser tooling that's available (Claude in Chrome or the built-in browser) to screenshot the changed routes at:

- 390, 768, 1024, and 1440 (the contract breakpoints in `design/contracts/token-contract.md`)

Check for: no horizontal scroll, no clipped or overlapping text, a consistent spacing rhythm, readable line length, and images that aren't stretched.

## 3. Accessibility

- [ ] One `<h1>` per page and headings in order
- [ ] Landmarks: `header`, `nav`, `main`, `footer`
- [ ] Every interactive element is reachable by Tab, shows a visible `:focus-visible` style, and works with Enter or Space
- [ ] Hover-only effects have a keyboard or touch equivalent, or are purely decorative
- [ ] Images have meaningful `alt` text (or `alt=""` if decorative). Icon-only buttons have an `aria-label`
- [ ] Text contrast is at least 4.5:1 (3:1 for text 24px and up)

## 4. Motion

- [ ] With `prefers-reduced-motion: reduce` emulated, nothing large moves or loops
- [ ] Only `transform`, `opacity`, `clip-path`, and `filter` are animated
- [ ] No jank while scrolling or moving the pointer. Pointer effects use motion values, not React state
- [ ] Listeners, RAF loops, and GSAP contexts are cleaned up on unmount (navigate away and back)

## 5. Performance

- [ ] `"use client"` only on the leaves that need it
- [ ] `next/image` with `sizes` for raster images, and `next/font` for fonts
- [ ] Videos and heavy media are lazy (`preload="none"` or loaded on viewport entry)
- [ ] No new heavy dependency without a reason (check the import cost)

## 6. Design system docs in sync

If this work touched `@theme` in `styles/globals.css`, `lib/fonts.ts`, or a shared primitive:

- [ ] `design/design-tokens.md` and `design/component-map.md` match the code
- [ ] `design/decisions.md` has a new dated entry
- [ ] No rule in `CLAUDE.md` or the skills contradicts the change

## 7. Playground safety

If shared files changed, confirm `/playground` and one internal `/playground/<slug>` still render, and that this command still lists only existing modules:

```bash
grep -rhoE "from ['\"]@/[^'\"]+['\"]" app/playground | sort -u
```
