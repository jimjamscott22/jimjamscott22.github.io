# SPEC: jamielab.org redesign

**Repo:** `jimjamscott22/jimjamscott22.github.io` (Jekyll on GitHub Pages, custom domain `jamielab.org`)
**Checked against:** `main` at `9596668` (Dec 16, 2026). The design doc surveyed `72f67e1`; the only later commit adds the doc itself.
**Source of truth for direction:** `docs/portfolio-rebuild-design-doc.md` (status: direction approved Dec 24, decisions D1 to D5). This spec turns that doc into buildable requirements. Where this spec and the design doc differ, this spec notes why (see §9).
**Companion:** `IMPLEMENTATION_PLAN.md` (phases, tasks, checks).

---

## 1. Summary

Replace the site's front-end layer (layouts, CSS, theme system, home page) with a token-based design system and a new layout, while keeping Jekyll, GitHub Pages, every URL, every JS tool and all existing content. The visual design itself comes from Claude Design; this spec fixes everything around it so Claude Code can build the plumbing before mockups arrive and slot the design in once they do.

## 2. Decisions already made (do not reopen)

| # | Decision | What it means for the build |
|---|---|---|
| D1 | Approach B: new design system and layout inside Jekyll on the `github-pages` gem | No new toolchain, no bundler, no Actions-based deploy |
| D2 | Terminal is an accent, not a frame | Remove `.terminal-frame` chrome, the `jamielab@console :: /path` top bar, and the fake "online" timestamp from `_layouts/default.html`. Keep `terminal.js` as a lab feature |
| D3 | Home page: learners first, then employers | Home opens on guides and learning paths; featured projects, about and résumé sit one visible step below. Update `PRODUCT.md` audience statement |
| D4 | 3 to 4 themes total: a light and a dark theme that follow `prefers-color-scheme` by default, plus 1 or 2 personality themes | Retire all eight current themes. Visitor override persists in `localStorage` |
| D5 | New content comes after the rebuild | Out of scope. Leave room in navigation and layout |

## 3. Fixed constraints

1. **Hosting:** GitHub Pages, `github-pages` gem, allowlisted plugins only. `CNAME` stays `jamielab.org`. No server, database or paid service.
2. **URLs:** every URL in the current `_site` build must still resolve after each phase. That includes `/blog/:year/:month/:day/:title/`, `/projects/:name/`, `/notes/:name/`, `/info/:name/`, `/lab/`, `/playground/`, `/tools/`, `/cve-tracker/`, `/security-tools/`, `/homelab/`, `/timeline/`, `/notes/`, `/info/`, `/archive/`, `/about/`, `/blog/`, `/projects/`, `/feed.xml`, `/sitemap.xml`, `/assets/files/resume.pdf`, `/404.html`.
3. **No build step:** vanilla JS in `assets/js/`. The only bundle stays `playground-cm.bundle.js`.
4. **Content untouched:** posts, notes, info pages and project case studies get front-matter changes only (for example `featured`, `weight`, `learning_path`). No rewriting.
5. **Accuracy:** no invented testimonials, metrics, certifications or outcomes (`PRODUCT.md`, "Evidence on Hand").
6. **Accessibility:** WCAG 2.2 AA contrast in every theme; skip link; visible focus; `aria-current="page"` on active nav; `prefers-reduced-motion` respected; keyboard-only navigation works; usable at 360 px wide; print stylesheet kept.
7. **CI green:** `.github/workflows/link-checker.yml` (Ruby 3.3, `JEKYLL_ENV=production jekyll build`, html-proofer with internal links) passes on every PR.
8. **SEO head logic kept:** per-page `seo_title`/`description`, Open Graph, Twitter cards, JSON-LD, `feed.xml`, `sitemap.xml`.
9. **Project images:** cards that set `image:` must also set `image_width`/`image_height` (from PR #50).
10. **Out of scope:** enabling the admin tooling (`project-admin.md`, `api/`), turning Giscus on, the separate `jamie-scott.vercel.app` site, DNS changes.

## 4. Current state (verified)

| Area | Where | Fact that matters for the build |
|---|---|---|
| Master layout | `_layouts/default.html` (338 lines) | Holds head, SEO, JSON-LD, sidebar nav, console-settings popover, top bar, terminal frame, footer and script tags. No `_includes/` directory exists |
| Other layouts | `post.html` (107), `project.html` (53) | Extend `default` |
| Structural CSS | `base.css` (3,436 lines, 65 KB), `custom.css` (2,380 lines, 42 KB, "cyber-lab overrides") | This is where the real weight is |
| Theme CSS | 8 × `theme-*.css`, 29 to 43 lines each (`light-terminal` is 134) | Already variable-only files. Themes are cheap to add but can only recolor, because layout, type and density live in `base.css`/`custom.css` |
| Theme loading | `default.html` line 66 hardcodes `theme-cyber-lab.css`; `theme-switcher.js` line 15 defaults to `soft-matrix` and swaps the stylesheet after load | Causes a likely flash of the wrong theme. Moot after D4, but the new engine must not repeat it |
| Theme colour meta | `default.html` line 25: `<meta name="theme-color" content="#000000">` | Must follow the active theme |
| Mermaid | `default.html` ~line 308, loaded from jsDelivr when `page.mermaid`, colours hardcoded | Must read theme tokens |
| Fonts | System monospace stack (`base.css` line 26), system sans in places | No webfonts today |
| Home | `index.md` | Typewriter `#intro`, identity line, three hardcoded project cards (CodeVault, Waypoint, VillageSim), one hardcoded guide |
| Projects index | `projects.md` | Already data-driven: `site.projects | sort: "weight"`, `featured` split, tag filter (`tag-filter.js`) |
| Collections | 10 posts, 15 projects, 5 notes, 11 info pages | |
| Effects | `matrix.js` (rain), `typewriter.js`, noise and scanline overlays, `loader.js` transition bar | Reduced-motion aware |
| Contact | `about.md` Formspree form | Kept unless Jamie says otherwise (open item O3) |
| CI | Only `link-checker.yml`, triggered on push and PRs to `main` | No Pages deploy workflow, so Pages most likely builds from the branch (open item O1) |

### JS selector contract

These classes and attributes are queried by JS. The new markup must keep them, or the plan must update the JS in the same PR.

| File | Selectors |
|---|---|
| `tag-filter.js` | `.tag-filter-btn` (`data-tag`), `.post-item` (`data-tags`) |
| `search.js` | `.post-item`, `.badge-post` |
| `tools.js` / `security-tools.js` | `.tool-card`, `.tool-cat-btn`, `.tool-cost-btn`, `.copy-btn`, `[data-category]`, `[data-type]` |
| `cve-tracker.js` | `.cve-card`, `.cve-sev-btn`, `.cve-status-btn` |
| `info.js` | `.info-card`, `.info-filter-btn[data-category]` |
| `wiki.js` | `.wiki-card`, `.wiki-filter-btn` |
| `timeline.js` | `.timeline-entry`, `.timeline-entries` |
| `archive.js` | `.archive-year`, `.archive-year-header` |
| `notes.js` | `.note-submit` |
| `terminal.js` | `.cli-terminal-close` |
| `code-copy.js` | `.code-copy-button` (created at runtime) |
| `theme-switcher.js` | `#theme-select`, `[data-theme-select]`, `#mode-toggle`, `#mode-icon`, `#mode-text` (replaced in Phase 2) |
| `matrix.js` | `#matrix-toggle-btn` |

Some of these are created by JS at runtime and never appear in the built HTML (`.code-copy-button`, `.toc-link` in `toc.js`, `#theme-stylesheet-next` in `theme-switcher.js`); the Phase 0 check lists them separately. Phase 0 also regenerates this table from the code (including `getElementById`), so treat it as a starting list, not the final one.

## 5. Target architecture

### 5.1 Templates

```
_includes/
  head.html            # meta, SEO, OG/Twitter, JSON-LD, feed link, stylesheets
  theme-init.html      # inline, render-blocking script (see 5.3)
  site-header.html     # brand + primary nav (five destinations) + theme picker
  site-footer.html
  scripts.html         # page-scoped script tags, mermaid block
  card-project.html    # params: project, size ("feature" | "compact")
  card-post.html       # params: post
  card-guide.html      # params: item (post, note or info page)
  status-badge.html    # params: status
  tag-list.html        # params: tags
_layouts/
  default.html         # composes the includes; no terminal chrome
  post.html
  project.html
  lab.html             # optional, if the design gives lab surfaces their own frame
```

Rules: layouts stay thin; any markup used on two or more pages becomes an include; includes take explicit parameters, no reliance on outer `page` variables except in `head.html`.

### 5.2 Token contract

All visual values come from CSS custom properties. Components never use raw colours or pixel sizes.

```css
:root[data-theme="<id>"] {
  /* colour */
  --color-bg; --color-surface; --color-surface-raised;
  --color-text; --color-text-muted; --color-border;
  --color-accent; --color-accent-contrast; --color-link; --color-link-visited;
  --color-focus; --color-success; --color-warning; --color-danger;
  --color-code-bg; --color-code-text;   /* plus Rouge token colours, see syntax.css */
  /* type */
  --font-body; --font-heading; --font-mono;
  --step--1; --step-0; --step-1; --step-2; --step-3; --step-4;   /* fluid type scale */
  --leading-body; --leading-tight;
  /* space, shape, motion */
  --space-1 … --space-8;
  --radius-sm; --radius-md; --radius-lg;
  --shadow-1; --shadow-2;
  --motion-fast; --motion-base; --easing;
  --density;                    /* multiplier used by spacing in cards/lists */
  color-scheme: light | dark;
}
```

A theme file sets these and nothing else. Target size: 30 to 60 lines. Themes may change type, radius, shadow, motion and density, not just colour (this is the new capability).

Files:

```
assets/css/
  tokens.css        # shared defaults (space, type scale) + every theme block
  site.css          # reset, layout, components, utilities, all built on tokens
  syntax.css        # Rouge colours mapped to --color-code-* tokens
  print.css         # moved out of base.css @media print
```

`images.css` folds into `site.css`. `base.css`, `custom.css` and the eight `theme-*.css` files are deleted at the end (Phase 6), not before.

### 5.3 Theme engine

1. `theme-init.html` is an inline script placed in `<head>` before any stylesheet. It reads `localStorage["jl-theme"]`; if absent or `"system"`, it picks the light or dark theme id from `matchMedia("(prefers-color-scheme: dark)")`. It sets `document.documentElement.dataset.theme` and updates `<meta name="theme-color">` from a small id-to-colour map. No flash on load.
2. One stylesheet (`tokens.css`) holds all themes, so switching is an attribute change, not a stylesheet swap.
3. A new `theme-picker.js` replaces `theme-switcher.js`. Options: System (default), Light, Dark, and the personality theme(s). It writes `localStorage["jl-theme"]`, listens for system changes while "System" is selected, and dispatches a `themechange` event.
4. Mermaid initialises with colours read from computed token values and re-renders on `themechange`.
5. Old keys (`theme`, `lastDarkTheme`) are migrated once: any old value maps to "system", then the old keys are removed.
6. With JS off, the dark/light theme still follows the system via a `@media (prefers-color-scheme)` fallback in `tokens.css` on `:root:not([data-theme])`.

### 5.4 Information architecture

Primary nav keeps the five destinations, in an order the design picks: **writing** (`/blog/`), **lab** (`/lab/`), **work** (`/projects/`), **about** (`/about/`), **résumé** (PDF). D3 suggests guides lead. The nav pattern (top bar, sidebar, drawer) is the designer's call; it must work at 360 px and with a keyboard.

Home page, top to bottom (D3):

1. Short intro: who Jamie is and what the site is for, in one or two sentences. No typewriter.
2. **Learn:** latest or pinned guides, plus learning paths. A learning path is a curated list built from front matter (see 5.5), for example "Lock down a Raspberry Pi" (SSH, UFW, backups) or "Self-host safely" (reverse proxy, Vaultwarden, Tailscale vs WireGuard). Paths are built from existing posts/notes/info pages only.
3. **Lab reference:** links to notes and info pages.
4. **Work:** featured projects from `site.projects` where `featured: true`, sorted by `weight`.
5. **About / résumé:** one compact block with résumé link and contact.

Everything on the home page is Liquid-driven. No hand-written cards.

### 5.5 Front-matter additions (only these)

| Key | On | Purpose |
|---|---|---|
| `featured: true` + `weight` | projects (already exist) | Home and projects index |
| `pinned: true` | posts | Home "Learn" block |
| `learning_paths: [id, …]` + `path_order` | posts, notes, info | Membership and order in a path |

Paths themselves are defined in `_data/learning_paths.yml` (`id`, `title`, `summary`). Paths and pins are content choices: Claude Code proposes a starter set in the PR and Jamie approves it.

### 5.6 Page types to build

Home, projects index (tag filter), project case study, blog index (search), blog post, lab hub, playground, tools, CVE tracker, security tools, homelab, timeline, notes index + note, info index + info page, archive, about (with contact), 404.

### 5.7 Effects

- Typewriter heading: removed (D2 and readability).
- Noise/scanline overlays and the fake status lines: removed (D2).
- Matrix rain: design decision. If kept, it lives in the lab only, off by default, and is honest about being decoration.
- `loader.js` transition bar: keep if the design keeps it, restyled through tokens.
- `terminal.js`: stays as a lab feature (D2), restyled through tokens.

## 6. Design deliverables (from Claude Design) and where they gate the build

| Deliverable | Needed before |
|---|---|
| Token sheet: values for every token in 5.2, per theme | Phase 3 (and final values in Phase 6) |
| Layout and nav pattern, desktop + 360 px | Phase 3 |
| Component specs: buttons, links, cards (project, post, guide), badges, tags, tables, callouts, code blocks, form fields, focus/hover/active states | Phase 3 |
| Page mockups: home, projects index, case study, blog index, post, about | Phase 4 |
| Lab hub and lab tool page treatments | Phase 5 |
| Final theme set (3 to 4) with names and contrast results | Phase 6 |

Phases 0 to 2 do not need any design input.

## 7. Acceptance criteria (whole project)

1. URL parity: the sorted list of HTML files in `_site` after the rebuild contains every path from the Phase 0 baseline.
2. CI green on the final PR.
3. No `.terminal-frame`, `.top-bar`, `site.time` status or typewriter on any page.
4. Theme follows the OS on first visit, persists an override, and shows no flash on hard reload (checked with throttled network).
5. Every theme passes WCAG AA for text, links, focus ring and badges (automated check plus a manual pass on the five core pages).
6. Every interactive lab tool works: playground run/share, tools, CVE filters, security-tools filters, tag filter, blog search, notes save, timeline, archive, terminal overlay, code copy.
7. Lighthouse (mobile) on home, a post and a case study: Accessibility ≥ 95, Performance no worse than the Phase 0 baseline, CLS < 0.1.
8. Home page renders from data only; changing `featured`/`pinned` front matter changes it with no template edit.
9. `THEMES.md`, `CLAUDE.md`, `AGENTS.md`, `PRODUCT.md` agree on the theme set, CSS architecture and the learners-first audience order.
10. Total shipped CSS is smaller than today's ~123 KB.

## 8. Open items

None of these block Phases 0 to 2. Defaults are what Claude Code does if Jamie hasn't answered by the phase listed.

| # | Question | Default | Needed by |
|---|---|---|---|
| O1 | Pages deploy source: "Deploy from a branch" or "GitHub Actions"? (Settings → Pages) | Assume branch-based; the plan doesn't change hosting either way | Not blocking |
| O2 | Integration branch: build Phases 3 to 6 on a long-lived `redesign` branch and merge to `main` once, so the live site never shows a half-migrated look? | Yes, use `redesign` | Phase 3 |
| O3 | Keep the Formspree contact form on `/about/`? | Keep, restyled | Phase 4 |
| O4 | Privacy: anything to add or remove (email, location, school)? | No change | Phase 4 |
| O5 | Personality theme moods | Claude Design proposes options for Jamie to pick | Phase 6 |
| O6 | Webfont? The jamielab app suite uses IBM Plex Mono | Designer's call. If a webfont is used, self-host a WOFF2 subset, `font-display: swap`, no Google Fonts | Phase 3 |
| O7 | Matrix rain: keep in lab or retire? | Designer's call (see 5.7) | Phase 5 |
| O8 | Starter learning paths and pinned guides | Claude Code proposes in the Phase 4 PR; Jamie edits | Phase 4 |

## 9. Corrections to the design doc

Checked against the code at `9596668`:

1. **Theme file size.** The doc says each `theme-*.css` is "~880 to 1,200 lines" and calls 8 themes "~8,000 CSS lines". They are ~880 to 1,200 **bytes** (29 to 43 lines; `light-terminal` is 134). The real cost is `base.css` + `custom.css` (~107 KB) holding all layout and many colour-specific rules. The conclusion still holds: themes can only recolor, and the token contract is what lets them change more.
2. **Theme seam confirmed.** `default.html` loads Cyber Lab; `theme-switcher.js` defaults to Soft Matrix. D4 retires both, so the default-theme question in the doc's §10.2 no longer needs an answer.
3. **Doc §3 row "Project cards need image_width/image_height"** is kept as a constraint (§3.9 here).
