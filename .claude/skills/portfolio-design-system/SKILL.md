---
name: portfolio-design-system
description: Use when setting the design direction or changing the design system of the remade portfolio, in Figma or in code. Covers how to choose a direction, the portfolio's typography and motion judgment, and the process for recording design-system changes. Token names, grid, and components are defined by the contracts in design/contracts/.
---

# Portfolio Design System

The portfolio is the product, so the design has to look authored. Every page should look like it came from one designer with a clear point of view.

**Where things live (one home each):**
- Token names, scale steps, breakpoints, and the 12-column grid: `design/contracts/token-contract.md`
- Grid types for layouts and variants: `design/contracts/grid-systems.md`
- Baseline components, required states, and naming: `design/contracts/component-contract.md`
- This project's token values: `design/design-tokens.md`. Its components: `design/component-map.md`. Its change log: `design/decisions.md`

This skill only adds what those files don't cover: direction, taste, and motion.

## 1. Settle direction first

For a new page, or for the system itself, decide these before building:

- **Concept:** one sentence describing the feeling (e.g. "editorial, quiet, precise; motion as punctuation, not decoration").
- **References:** 2–3 concrete sites or shots, and what exactly to take from each.
- **Type:** display face and text face, and the role of each.
- **Color:** values for the contract roles (`bg`, `surface`, `fg`, `primary`, `accent`, and so on). The current identity is light by default with a dark theme, graphite and one orange (values in `design/design-tokens.md`, reasoning in `design/notes/art-direction.md`). Reuse it or replace it on purpose.
- **Signature moment:** the one interaction or layout move people remember.

Show 2–3 directions, each on a different grid from `grid-systems.md`. Avoid generic defaults: a centered hero with a gradient blob, three equal feature cards, stock purple-blue gradients, emoji icons, or same-weight type everywhere.

## 2. Typography judgment

Sizes go on the contract steps (`xs` to `5xl`). Within them:
- Body text 16–18px, line-height 1.5–1.6, measure 60–75ch.
- Display steps (`4xl`, `5xl`) may use fluid `clamp()` values, with tight leading (0.9–1.1) and slight negative tracking. Small uppercase labels get positive tracking.
- Use at most 2 families plus mono. Create hierarchy with size and weight contrast, not color alone.

## 3. Motion

Load `web-animation-design` for specifics. Motion is a layer on a working layout, so add it after the static build works.
- Motion explains change: entrances, state, and spatial relationships. It never just decorates.
- UI feedback takes 150–300ms. Section reveals take 400–800ms. Use ease-out curves for entrances. Stagger related items by 30–80ms.
- Animate only `transform`, `opacity`, `clip-path`, and `filter`.
- Respect `prefers-reduced-motion` (`useReducedMotion()`, or the `motion-safe:` and `motion-reduce:` variants). Replace movement with opacity or nothing.

## 4. Content

Keep content (projects, experience, copy) in typed data files, not inline in JSX.

## 5. Changing the system

When a variable, style, component, `@theme` token, font, or primitive changes, or the user states a design decision:

1. Make the change on the right track. Figma changes happen on the Design track. Changes to `styles/globals.css`, `lib/fonts.ts`, or primitives happen on the Code track. Tokens change in Figma first, then get synced. If a token has to change in code first, flag it so Figma is updated too.
2. Update `design/design-tokens.md` or `design/component-map.md` to match, including the "Last synced" line.
3. Add a dated entry at the top of `design/decisions.md`.
4. If the change contradicts a rule anywhere, rewrite that rule. Never leave two rules that conflict.
5. If a playground token was touched, run the playground check in `frontend-quality-check`.
