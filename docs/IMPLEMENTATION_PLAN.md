# IMPLEMENTATION PLAN: jamielab.org redesign

Read `SPEC.md` first. This plan breaks the build into small phases. Each phase is one PR, ends with the site building and CI green, and can be reviewed on its own.

**Repo:** `jimjamscott22/jimjamscott22.github.io`
**Who merges:** Jamie. Merging to `main` publishes the live site.

---

## How to use this plan (for Claude Code)

- Work one phase at a time. Do not start a gated phase until its design input exists in the repo (see "Design gate" on each phase).
- One branch and one PR per phase. Branch names: `redesign/p0-baseline`, `redesign/p1-includes`, and so on.
- Phases 0 to 2 cause no visible change and target `main`. Phases 3 to 6 target the integration branch `redesign` (SPEC O2), which merges to `main` once in Phase 7.
- Run the **standard checks** (below) before every commit you want reviewed, and paste their output summary into the PR description.
- If a check fails for a reason that exists on `main` today (for example the `http://pi.hole` link), note it in the PR rather than "fixing" it unasked.
- Never change content prose. Front matter only, and only the keys in SPEC §5.5.
- Keep the JS selector contract (SPEC §4). If you must rename a class, update the JS in the same commit and list it in the PR.

### Environment

```bash
export LANG=C.UTF-8 LC_ALL=C.UTF-8
bundle install
gem install html-proofer
```

### Standard checks

```bash
# 1. Production build
JEKYLL_ENV=production bundle exec jekyll build

# 2. Internal links (same as CI)
htmlproofer ./_site --disable-external --allow-hash-href \
  --ignore-urls "/^http:\/\/127.0.0.1/,/^http:\/\/0.0.0.0/,/^http:\/\/localhost/,/^http:\/\/pi.hole/"

# 3. URL parity against the Phase 0 baseline
bin/url-parity

# 4. Selector contract still satisfied
bin/selector-check
```

Plus, from Phase 3 on: manual pass at 360 px and 1280 px, keyboard-only pass, reduced-motion pass, light and dark OS setting.

---

## Phase 0: Baseline and safety net

**Design gate:** none. **Target:** `main`. **Visible change:** none.

Tasks:
1. Add `bin/url-parity` (bash or Ruby, no new gems): builds `_site`, lists every `*.html`, `*.xml`, `*.json` and `*.pdf` path, compares with `docs/redesign/baseline-urls.txt`, exits non-zero on any missing path (new paths are fine). Commit the baseline file generated from current `main`.
2. Add `bin/selector-check`: greps `assets/js/*.js` (excluding `vendor/`, `*.bundle.js`, `project-admin.js`) for `querySelector*`, `getElementById`, `getElementsByClassName`, `closest`, `dataset.*`, writes `docs/redesign/selector-contract.txt`, then checks each class/id/attribute appears in at least one built page in `_site`. Some selectors are created by JS at runtime and never appear in static output (for example `.code-copy-button` in `code-copy.js`, `.toc-link` in `toc.js`, `#theme-stylesheet-next` in `theme-switcher.js`). Detect these by also grepping for `className =`, `classList.add`, `.id =` and `setAttribute` in the same file, list them in a `runtime` section of the contract, and skip them in the `_site` check. Keep a short `docs/redesign/selector-exceptions.txt` for any the grep misses. Commit the generated contract. Compare it with SPEC §4 and note differences in the PR.
3. Record a performance and accessibility baseline: Lighthouse mobile for `/`, one post (`/blog/2026/01/18/vaultwarden-backup-solution/`) and one case study (`/projects/waypoint/`). Save the scores in `docs/redesign/baseline-lighthouse.md`. If Lighthouse can't run in your environment, say so in the PR and leave the file with a TODO for Jamie.
4. Take full-page screenshots of the five core pages at 360 px and 1280 px into `docs/redesign/baseline-screens/` (Playwright or headless Chrome, run locally, not committed as a dependency). Skip with a note if no browser is available.
5. Add `redesign` to the `branches:` lists in `.github/workflows/link-checker.yml` for both `push` and `pull_request`, so the integration branch gets CI.
6. Create the `redesign` branch from `main` after this PR merges (Jamie or Claude Code, once approved).

Done when:
- `bin/url-parity` and `bin/selector-check` pass on unchanged `main`.
- CI is green and runs on PRs to `redesign`.

---

## Phase 1: Split the layout into includes (no visual change)

**Design gate:** none. **Target:** `main`. **Visible change:** none.

Tasks:
1. Create `_includes/` and move markup out of `_layouts/default.html` into `head.html`, `site-header.html` (current sidebar and console-settings popover, unchanged), `site-footer.html` and `scripts.html`. The terminal frame stays for now.
2. Create `card-project.html`, `card-post.html`, `status-badge.html`, `tag-list.html`, reproducing today's card markup exactly (`projects.md`, `blog.md`, `index.md`).
3. Replace duplicated card markup in `projects.md`, `blog.md` and `index.md` with the includes.
4. Make the home page's featured cards come from `site.projects | where: "featured", true | sort: "weight"` instead of hardcoded HTML. Keep the featured guide as is for now.
5. Keep `post.html` and `project.html` extending `default`.

Done when:
- Standard checks pass.
- A diff of `_site` before and after, ignoring whitespace (`diff -rbw`), shows only whitespace and ordering changes. If ordering of home cards changes, set `weight` so it matches today (CodeVault, Waypoint, VillageSim).

---

## Phase 2: Token contract and theme engine (no intended visual change)

**Design gate:** none. Uses interim token values copied from today's Cyber Lab (dark) and Light Terminal (light) themes, so the build is testable now. Final values arrive in Phase 6. **Target:** `main`.

Tasks:
1. Add `assets/css/tokens.css` with the full token list from SPEC §5.2. Define two interim themes, `dark` and `light`, mapping today's Cyber Lab and Light Terminal colours. Add the `:root:not([data-theme])` + `prefers-color-scheme` fallback.
2. Add `assets/css/legacy-bridge.css`, loaded after `base.css`/`custom.css`, that maps the old variables (`--bg-primary`, `--text-primary`, `--accent-bright`, `--border-color`, etc.) to the new tokens. This lets the old CSS keep working on top of the new engine.
3. Add `_includes/theme-init.html` (SPEC §5.3) inline in `<head>` before stylesheets. Include the `theme-color` map.
4. Add `assets/js/theme-picker.js`: options System, Light, Dark. Persist `localStorage["jl-theme"]`. Migrate and remove the old `theme` and `lastDarkTheme` keys. Dispatch `themechange`.
5. Replace the eight-option `<select>` and the light/dark button in the console-settings popover with the new picker. Stop loading `theme-*.css` files (leave the files in place until Phase 6).
6. Make Mermaid read token colours and re-render on `themechange`.
7. Update `bin/selector-check` expectations for the removed theme-switcher ids.

This phase does change one visible thing: visitors lose six of the eight themes, and first-time visitors get the OS setting. That is D4 arriving early. Say so in the PR.

Done when:
- Standard checks pass.
- Hard reload with a saved choice and a throttled network shows no flash.
- Switching OS light/dark while "System" is selected updates the page live.
- A Mermaid diagram page (`/timeline/` or `/notes/`, both set `mermaid: true`) renders in both themes.

---

## Design gate before Phase 3

Before any of Phases 3 to 6 starts, these must be committed under `docs/redesign/design/`:

- `tokens.md` (or `.json`): values for every token, per theme
- Layout and nav pattern at 360 px and 1280 px
- Component specs with all states (SPEC §6)
- Page mockups for home, projects index, case study, blog index, post, about

These come from Claude Design and Jamie's approval, not from Claude Code. If they are missing, stop and say which ones.

---

## Phase 3: New base layout and component stylesheet

**Design gate:** token sheet, layout/nav, component specs. **Target:** `redesign`.

Tasks:
1. Write `assets/css/site.css` on tokens only: reset, layout grid, header/nav, footer, typography, links, buttons, cards, badges, tags, tables, callouts, code blocks (with `syntax.css` mapped to `--color-code-*`), forms, focus styles, utilities, reduced-motion rules. Move the print rules into `print.css`.
2. Rewrite `default.html` and `site-header.html`/`site-footer.html` to the new layout. Remove the terminal frame, the `jamielab@console` top bar, the `online` timestamp, `user: jamie`/`access: granted` lines, and the noise/scanline overlays (D2).
3. Add a front-matter switch `legacy_styles: true` that makes `default.html` also load `base.css`, `custom.css` and `legacy-bridge.css`. Set it in `_config.yml` defaults for every page and collection. To migrate a page, set `legacy_styles: false` in that page's own front matter (deleting the key is not enough, because Jekyll reapplies the `_config.yml` default). Once every page in a collection is migrated, change that collection's default to `false` instead. Nothing is migrated in this phase except the 404 page, which proves the new stylesheet works end to end.
4. Update the theme tokens to the designer's values for the light and dark themes.
5. Restyle `card-*`, `status-badge`, `tag-list` includes to the new component specs, keeping every class in the selector contract (add new classes alongside old ones where needed).

Done when:
- Standard checks pass.
- The 404 page matches the component specs at 360 px and 1280 px.
- All other pages still render in the old look (via `legacy_styles`) with no breakage.
- Keyboard focus is visible on every interactive element in the new header.

---

## Phase 4: Core pages

**Design gate:** page mockups for home, projects index, case study, blog index, post, about. **Target:** `redesign`.

Split into two PRs if it grows past ~1,000 changed lines:

**4a. Home (D3, learners first)**
1. Add `_data/learning_paths.yml` and `card-guide.html`.
2. Propose a starter set: 2 or 3 learning paths built only from existing posts, notes and info pages, and which posts get `pinned: true`. Put the proposal at the top of the PR description for Jamie to edit (SPEC O8).
3. Build `index.md` in the order from SPEC §5.4: intro, Learn (pinned guides + paths), Lab reference, Work (featured projects), About/résumé. All Liquid-driven. Remove `typewriter.js` from the home page.
4. Set `legacy_styles: false` on the home page.

**4b. Projects, case study, blog, post, about**
1. `projects.md`: new layout, tag filter still driven by `tag-filter.js`.
2. `_layouts/project.html`: Problem / Approach / Lessons sections, status badge, tech tags, repo and demo links.
3. `blog.md`: new layout, search still driven by `search.js`.
4. `_layouts/post.html`: reading time, tags, keep Giscus block (still disabled), keep BlogPosting JSON-LD.
5. `about.md`: new layout; keep the Formspree form unless Jamie said otherwise (O3); apply any privacy changes (O4).
6. Set `legacy_styles: false` on these pages, and change the `projects` and `posts` collection defaults in `_config.yml` to `false`.

Done when:
- Standard checks pass.
- Tag filter and blog search work.
- Changing `featured`, `weight` or `pinned` in front matter changes the home page without touching templates.
- Each page matches its mockup at 360 px and 1280 px.
- Lighthouse Accessibility ≥ 95 on home, a post and a case study.

---

## Phase 5: Lab pages

**Design gate:** lab hub and lab tool treatments. **Target:** `redesign`.

Migrate one page per commit, in this order (simplest first): `lab.md`, `homelab.md`, `timeline.md`, `archive.md`, `notes.md` + `_notes`, `info.md` + `_info`, `security-tools.md`, `cve-tracker.md`, `tools.md`, `playground.md`.

For each page:
1. Rebuild the page markup on the new components, keeping every selector in the contract.
2. Set `legacy_styles: false` on it (and change its collection's default to `false` where relevant).
3. Exercise its JS by hand: filters, search, save, run/share, copy.

Also:
- Restyle the `terminal.js` overlay through tokens. It is the terminal accent (D2).
- Matrix rain: apply the designer's decision (O7). If retired, remove `matrix.js` and its toggle; if kept, limit it to the lab, off by default.
- Restyle the `loader.js` transition bar through tokens, or remove it if the design drops it.

Done when:
- Standard checks pass.
- No page in `_site` still loads `base.css` or `custom.css` (grep the built HTML).
- Every item in SPEC §7.6 works.

---

## Phase 6: Final themes and cleanup

**Design gate:** final theme set (3 to 4) approved by Jamie (O5). **Target:** `redesign`.

Tasks:
1. Add the 1 or 2 personality themes to `tokens.css` and the picker.
2. Run a contrast check for every theme (script or tool of your choice, run locally); fix failures in token values only. Commit the results to `docs/redesign/contrast.md`.
3. Delete `base.css`, `custom.css`, `legacy-bridge.css`, `images.css`, the eight `theme-*.css` files, `theme-switcher.js`, `typewriter.js` if unused, and the `legacy_styles` switch and its `_config.yml` defaults.
4. Update docs so they agree: `THEMES.md` (new theme set and token contract), `CLAUDE.md` and `AGENTS.md` (CSS architecture, includes, theme engine), `PRODUCT.md` (theme count; audience order: learners first, then employers, per D3). Retire or update `docs/THEME_GUIDE.md`.
5. Remove the "online" style status text from any remaining place and check `site.time` is no longer shown anywhere.

Done when:
- Standard checks pass.
- Total CSS in `assets/css/` is under today's ~123 KB.
- Every theme passes AA (SPEC §7.5).
- `grep -r "terminal-frame\|top-bar\|theme-cyber-lab" _layouts _includes assets` returns nothing.

---

## Phase 7: Launch

**Target:** PR from `redesign` to `main`.

1. Rebase or merge `main` into `redesign`; resolve any content changes made meanwhile.
2. Run the standard checks, Lighthouse on the three baseline pages, and the full SPEC §7 checklist. Put results in the PR description against the Phase 0 baseline.
3. Jamie reviews on a local `bundle exec jekyll serve` and merges. Merging publishes.
4. After deploy, check `https://jamielab.org` loads, the custom domain and HTTPS still work, `feed.xml` and `sitemap.xml` load, and the résumé PDF opens.

Rollback: revert the merge commit on `main`. The old CSS lives in git history.

---

## Phase map

| Phase | Needs design input | Target | Visible change |
|---|---|---|---|
| 0 Baseline | No | `main` | None |
| 1 Includes | No | `main` | None |
| 2 Theme engine | No | `main` | Theme picker shrinks to System/Light/Dark |
| 3 Base layout | Tokens, layout, components | `redesign` | 404 page only |
| 4 Core pages | Page mockups | `redesign` | Home, work, writing, about |
| 5 Lab pages | Lab treatments | `redesign` | Lab surfaces |
| 6 Themes + cleanup | Final theme set | `redesign` | Personality themes |
| 7 Launch | No | `main` | Everything goes live |

## Out of scope

New content (D5), Giscus, the admin tooling and `api/`, `jamie-scott.vercel.app`, DNS and Pages settings, moving off Jekyll.
