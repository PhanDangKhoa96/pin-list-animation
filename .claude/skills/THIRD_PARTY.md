# Vendored third-party skills

These were copied from upstream on 2026-10-25 and reviewed before they were added. Test, eval, and non-Claude agent folders were left out. To update a skill, re-clone it, review the diff (especially `scripts/`), and replace the folder.

| Folder | Skill name | Source | Commit | License |
|---|---|---|---|---|
| `taste-skill/` | `design-taste-frontend` | https://github.com/Leonxlnx/taste-skill | `12af471` | MIT |
| `ui-ux-pro-max/` | `ui-ux-pro-max` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | `d14efff` | MIT |
| `hallmark/` | `hallmark` | https://github.com/Nutlope/hallmark | `7ec8682` | MIT |
| `gsap-*/` (core, timeline, scrolltrigger, react, performance, plugins, utils) | `gsap-*` | https://github.com/greensock/gsap-skills | `aed9cfd` | MIT |
| `sync-figma-token/` | `sync-figma-token` | https://github.com/firebenders/sync-figma-token-skill | `c017392` | see repo |
| `principle-*/` (all 24), `correct/`, `in-your-own-words/` | same names | Lauren Tan's pstack, https://github.com/cursor/plugins (`harness/pstack/claude-code/skills/`). Licence in `LICENSE-pstack`. `poteto-mode`, the verification skills and the multi-model skills were left out: they depend on Cursor paths, an adapter doc and model setup | `99b609a` | MIT |
| `../agents/comment-sicko.md` | `comment-sicko` agent | Lauren Tan's pstack (`harness/pstack/claude-code/agents/`). Adapted: `/how` and `/why` aren't installed, so it reads the code and the cited source instead; keeps must cite a URL. The `no-comments` skill was left out (needs `poteto-mode` and `/architect`); `lint/no-comments.mjs` enforces the keep-list instead | `182f2ce` | MIT |
| `jury/` | `jury` | https://github.com/juliobsz/skills (`jury/` only; `/awwwards` left out because it skips the Figma-first Design track) | `ea8f145` | MIT |
| `next-*/` (dev-loop, bundle-optimizer, cache-components-adoption, cache-components-optimizer, partial-prefetching-adoption, partial-prefetching-optimizer) | `next-*` | https://github.com/vercel/next.js (`skills/`), installed 2026-10-28 with `npx skills add vercel/next.js -a claude-code`; hashes in `/skills-lock.json`, update with `npx skills update` | see lockfile | MIT |
| `threejs-*/` (fundamentals, react-three-fiber, shaders, textures, postprocessing, performance) | `threejs-*` | https://github.com/CloudAI-X/threejs-skills (6 of 13; animation, asset-pipeline, geometry, interaction, lighting, loaders, materials left out) | `0e18186` | MIT |

## What the scripts do
- **taste-skill:** drives a local headless Chrome for inspection and screenshots. `assets.mjs` calls public-domain image APIs (Openverse, Wikimedia, Met, AIC, NASA, archive.org). Writes history to `~/.taste-skill/`.
- **hallmark:** has a lint, a capture tool (headless Chrome), and an optional image generator that needs an API key from an env var. `install-hook.mjs` would add a PostToolUse hook to `.claude/settings.json`, which is **not installed**.
- **ui-ux-pro-max:** local Python search over bundled CSV data. No network access.
- **jury:** `serve.mjs` serves a build on 127.0.0.1, `shoot.mjs` drives Playwright Chromium for screenshots and metrics and writes them to an output folder, `audit.mjs` fetches the target site's pages. The only other network call is axe-core from jsdelivr, which is checked against a pinned sha384 before use. First run needs Playwright and axe-core in `~/.cache/jury` (its SKILL.md has the command). Its text mentions `/awwwards`, which isn't installed here.
- **next-***: instructions only, no scripts. `next-dev-loop` drives the browser through `agent-browser` (`npm i -g agent-browser`, asks first) and the dev server's `/_next/mcp`.
- **gsap-***, **threejs-***, **principle-***, **correct** and **sync-figma-token:** instructions only, no scripts.
