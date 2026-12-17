# Design doc: Rebuild the jamielab.org portfolio

**Status:** Draft for Jamie's review. Not yet shared.
**Audience:** Jamie, then Claude Design (as the brief for the visual design).
**Repo:** `jimjamscott22/jimjamscott22.github.io` (Jekyll, GitHub Pages, jamielab.org)
**Code surveyed:** `main` at `72f67e1` ("Update gems to clear Dependabot alerts (#51)").

> **Please confirm before sharing:** Section 10 lists everything I assumed about how the system works. Section 9 lists open questions, including what the "new content" is. I did not invent it.

---

## 0. What was read

- **Local copy (Legion5i, `D:\Code\Web Dev\jimjamscott22.github.io`):** on `main` at the same commit `72f67e1`, matching `origin/main`. No other branches, stashes or untracked files. Every file shows as modified in `git status`, but a diff that ignores CR at end of line is empty, so the only difference from GitHub is Windows line endings (CRLF). There are no unpushed changes.
- **Cited files** are named in each section. Prior art is in `PRODUCT.md`, `AGENTS.md`, `CLAUDE.md`, `THEMES.md`, and `docs/`.

---

## 1. Problem

The site works and is well documented, but its identity is a single idea, a CRT terminal, applied to every page. Jamie wants a rebuild "in a whole new way": new layout, new themes, some new content, with no specific design in mind.

What the code shows about why the current design is hard to evolve:

1. **Every page is wrapped in a fake terminal window.** `_layouts/default.html` puts all content inside `.terminal-frame` (traffic-light dots, a title bar) under a fake `jamielab@console :: /path` top bar and an "online" status that is really the build timestamp (`site.time`). A project case study and a blog post both read as "a terminal window", which limits layout options.
2. **Themes only recolor.** Eight `theme-*.css` files (~880–1,200 lines each, e.g. `theme-cyber-lab.css`) override variables and many component rules on top of `base.css` (3,436 lines) and `custom.css` (~42 KB). Themes cannot change layout, type scale, or density. Because themes are not a small token set, adding or retiring a theme is expensive.
3. **The theme system has seams.** `default.html` hardcodes the Cyber Lab stylesheet, but `theme-switcher.js` defaults returning visitors to `soft-matrix` and swaps the stylesheet after load (a flash of the wrong theme is likely; not yet verified in a browser). `<meta name="theme-color">` is fixed at `#000000`. Mermaid colors are hardcoded green in `default.html`, so diagrams ignore the theme. Docs disagree on the theme count: `PRODUCT.md` says five, `THEMES.md`/`CLAUDE.md` say eight, and `AGENTS.md` lists five.
4. **Navigation is five items in a sidebar.** `default.html` has work, writing, lab, about, résumé, plus a "console settings" popover. The lab hub (`lab.md`) hides eight surfaces (playground, tools, CVE tracker, security tools, homelab, timeline, notes, info) behind one link. The home page (`index.md`) is hand-written HTML cards with hardcoded featured projects.
5. **The site has two audiences** (`PRODUCT.md`: learners and employers/collaborators, "equally important") and the identity line says Jamie is "looking for an internship or entry-level role" (`index.md`), but the first screen is a typewriter heading plus a console, not a clear introduction to the work.

## 2. Goals

1. A distinctive new look and layout that works for both audiences. A recruiter should understand who Jamie is and see best work in under 30 seconds; a learner should be able to find a guide quickly.
2. **A real theme system:** a small, documented set of design tokens (color, type, spacing, radius, motion, density) so that a theme is ~30–60 lines, not ~1,000, and themes can differ in more than color.
3. New themes (count and mood are open, see §9), including at least one light theme and one theme that respects `prefers-color-scheme`.
4. New content (open question, §9), with structure that makes adding it cheap.
5. Preserve everything in `PRODUCT.md` "Product Principles": accurate claims, accessibility, mobile support, print layout (`base.css` has a `@media print` block), and the usefulness of existing technical content.
6. Keep every existing URL working (see §3, fixed constraints).

## 3. Non-goals and fixed constraints

**Fixed (do not change without Jamie's say-so):**

| Constraint | Source |
|---|---|
| Name "JamieLab" / jamielab.org and tagline "Experiments. Networks. Homelab. Code." | `PRODUCT.md` "Brand Commitments", `_config.yml`, `CNAME` |
| Static hosting on GitHub Pages; Jekyll with the `github-pages` gem, so only allowlisted plugins | `Gemfile`, `CLAUDE.md` "Architecture" |
| Existing permalinks: `/blog/:year/:month/:day/:title/`, `/projects/:name/`, `/notes/:name/`, `/info/:name/`, plus `/lab/`, `/playground/`, `/tools/`, `/cve-tracker/`, `/security-tools/`, `/homelab/`, `/timeline/`, `/about/` | `_config.yml`, root `.md` files |
| No bundler or build step; vanilla JS in `assets/js/` (exception: pre-bundled CodeMirror for the playground, ~439 KB) | `CLAUDE.md` "JavaScript" |
| Accuracy: no invented testimonials, benchmarks, certifications, or outcomes | `PRODUCT.md` "Evidence on Hand" |
| Accessibility and mobile support must not regress (skip link, `aria-current`, `prefers-reduced-motion` handling in `loader.js`/`base.css`) | `default.html`, `PRODUCT.md` |
| CI must stay green: Jekyll production build then html-proofer (internal links) on Ruby 3.3 | `.github/workflows/link-checker.yml` |
| Project cards need `image_width`/`image_height` when `image:` is set | PR #50, `projects.md` |
| CSS split: structure in `base.css`, colors in themes, shared utilities `images.css`/`syntax.css` | `CLAUDE.md` "CSS Architecture" (this split may be redefined by the rebuild, see §5) |

**Non-goals:**
- Rewriting existing posts, notes, info pages, or project case studies (content may get light front-matter changes only).
- Moving off GitHub Pages or adding a server, database, or paid service.
- Re-implementing the playground, tools, CVE tracker, or terminal logic (`playground.js`, `tools.js`, `cve-tracker.js`, `terminal.js`). They get restyled, not rewritten.
- Turning the unfinished admin tooling on (`project-admin.md`, `api/`; excluded from the build in `_config.yml`).

## 4. What exists today (inventory for the designer)

| Area | Where | Notes |
|---|---|---|
| Layouts | `_layouts/default.html` (338 lines), `post.html`, `project.html` | No `_includes/`. Nav, head/SEO, JSON-LD, and script tags all live in one file. |
| Content | 10 posts; collections: 15 projects, 5 notes, 11 info pages | Projects carry `status`, `tech_stack`, `featured`, `weight`, `image`, `repo`, `demo`, `writeup`, `description`, `last_updated` (`_projects/waypoint.md`). Three are `featured: true`. |
| Home | `index.md` | Hardcoded cards for CodeVault, Waypoint, VillageSim and one featured guide, profile card. Not driven by `featured:` front matter. |
| Pages | `projects.md` (tag filter via `tag-filter.js`), `blog.md` (search), `lab.md`, `about.md` (Formspree contact form), `homelab.md`, `timeline.md`, `tools.md`, `playground.md`, `cve-tracker.md`, `security-tools.md`, `notes.md`, `info.md`, `archive.md`, `404.html` | Data-driven pages read `_data/cves.yml`, `_data/security_tools.yml`, and `assets/data/*.json` (Liquid-generated JSON for search and wiki). |
| Themes | 8 files in `assets/css/`; selection saved in `localStorage["theme"]` | Cyber Lab (default), Enhanced Matrix, Soft Matrix, Neon Terminal, Amber Phosphor, Oceanic Console, Solarized Lab, Light Terminal (`THEMES.md`). |
| Effects | `matrix.js` (rain toggle), `typewriter.js` (h1), noise and scanline overlays, `loader.js` page-transition bar | Reduced-motion aware. |
| Comments | Giscus configured but `enabled: false` (`_config.yml`) | |
| SEO | Per-page `description`/`seo_title`, OG/Twitter, JSON-LD, hand-written `feed.xml` and `sitemap.xml` | PR #50 finished the audit. Keep the head logic. |
| Images | `img/*.webp`, `img/og-card.png` | |
| Résumé | `assets/files/resume.pdf` | Direct link in nav. |

## 5. Approaches

### Approach A: Re-skin in place
Keep the structure (sidebar, terminal frame, 8 theme files). Replace colors and fonts, add or swap a few themes, soften the CRT effects, and rewrite `index.md`.

- **Pros:** Smallest change; lowest risk to URLs, JS, and CI; could ship in days.
- **Cons:** Does not meet "a whole new way": the layout is still a sidebar plus a terminal window. Themes stay expensive, and the seams in §1.3 remain.

### Approach B: New design system and layout, still Jekyll on the `github-pages` gem (recommended)
Rebuild the front-end layer inside the current repo and hosting model:

1. Introduce `_includes/` (head, nav, footer, project card, post card, theme picker), so layouts stop being monoliths.
2. Define a token contract (CSS custom properties on `:root[data-theme="…"]`) and collapse the 8 theme files into one `themes.css` (or one small file per theme) of 30–60 lines each. `base.css`/`custom.css` are replaced by a new component stylesheet built on tokens.
3. Set the theme before first paint (a tiny inline script in `<head>` reading `localStorage` and `prefers-color-scheme`), which removes the flash and also lets `theme-color` and Mermaid follow the theme.
4. New layout and information architecture chosen by Claude Design within the fixed constraints (§3). Home page driven from `site.projects` (`featured`, `weight`) and the latest post, so it stops being hand-edited HTML.
5. Keep all existing URLs, JS tools, data files, and content. Restyle the lab surfaces through the shared component classes.

- **Pros:** Delivers a genuinely new look and layout and a cheap theme system; no new toolchain, so CI, GitHub Pages and htmlproofer keep working; content stays portable.
- **Cons:** It is a large front-end change (~3,400 + ~42 KB of CSS to replace; every page template touched). Interactive pages (`tools.js`, `terminal.js`, `playground.js`) have class-name dependencies that need an audit. Jekyll 3.x / `github-pages` limits remain (no modern plugins).

### Approach C: Change the toolchain (Astro, Eleventy, or similar) deployed by GitHub Actions
Port content to a modern static-site generator and publish with a Pages Actions workflow.

- **Pros:** Components, content collections, and image optimization are much better; freedom from `github-pages` plugin limits.
- **Cons:** Biggest cost and risk: porting 41 content files plus Liquid-dependent pages, regenerating feeds/sitemap/JSON data, re-doing CI, and a new thing to maintain while Jamie is job hunting. Most of the benefit (tokens, components, new layout) is reachable with B. Hosting changes (switching Pages to the Actions source) are also outward-facing.

### Recommendation
**Approach B.** It satisfies "a whole new way" visually and structurally without touching hosting or content, and the token-based theme system is the part of the rebuild that keeps paying off. Revisit C only if, after B, Jekyll's limits are actually blocking something concrete.

## 6. What Claude Design should produce

Open decisions (Claude Design chooses, Jamie approves):
- Overall layout metaphor and navigation pattern (the sidebar is not sacred; the five destinations are, see below).
- Typography pairing and type scale.
- The theme set: names, moods, and which are light vs dark (see §9 for counts).
- Home page composition and project/post card designs.
- Whether the terminal motif survives (as an accent, such as the interactive `terminal.js` or a footer) or is retired.

Fixed inputs the design must accommodate:
- Destinations: work (`/projects/`), writing (`/blog/`), lab (`/lab/`, 8 sub-surfaces), about, résumé (PDF link).
- Page types to design: home, project index with tag filter, project case study (Problem / Approach / Lessons sections, status badge, tech tags, repo/demo links), blog index with search, blog post (reading time, tags, optional comments), lab hub, lab tools (code playground, tools, CVE tracker, security tools catalog), homelab, timeline, notes, info reference pages, about with contact form, 404.
- Component states: focus, hover, active nav, status badges (`building` etc.), code blocks with Rouge syntax colors (`syntax.css`), tables, callouts, images with consistent treatment (`images.css`).
- Deliverables requested: a token sheet (colors for each theme at minimum for bg, surface, text, muted, accent, link, border, code colors; type scale; spacing; radii; motion), page mockups at mobile and desktop widths, and an accessibility note (contrast target WCAG AA).

## 7. Risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| Broken links or lost URLs | Permalinks are indexed and the site has backlinks | Keep permalinks fixed; html-proofer in CI; compare `_site` URL lists before and after |
| JS tools break when class names change | `tools.js`, `terminal.js`, `playground.js`, `cve-tracker.js`, `tag-filter.js`, `search.js` query the DOM | Inventory selectors first; keep or alias class names; test each lab page |
| Accessibility or mobile regressions | `PRODUCT.md` commits to both | Contrast check per theme; keyboard pass; reduced-motion; test at 360 px |
| Scope creep from "new content" | Content is undefined | Treat as separate PRs after the shell lands (§9) |
| Theme explosion | 8 themes already cost ~8,000 CSS lines | Cap the new set (suggest 3–5) and enforce the token contract |
| Performance regressions from effects and fonts | The site is static and light today | Prefer system or self-hosted subset fonts; keep effects optional |
| Local build quirks slow verification | Needs `LANG=C.UTF-8 LC_ALL=C.UTF-8`, `bundle install`, and `gem install html-proofer` | Document in the PR template; rely on CI |
| Pre-existing issues surface | e.g. html-proofer flags `http://pi.hole/admin` (ignored in CI), unfinished `backing-up-pi` post, leftover `# DRAFT by Claude` YAML comments from PR #50 | Fix or leave deliberately; note in the PR |

## 8. Rollout plan

1. **Design (Claude Design):** token sheet, themes, page mockups, accessibility notes. Jamie approves direction before any code.
2. **Foundation PR:** `_includes/`, token contract, early theme script, new base layout. Old themes are still available so nothing is lost.
3. **Core pages PR:** home (data-driven), projects, project case study, blog, post, about.
4. **Lab pages PR:** restyle the lab hub and the eight lab surfaces; verify each interactive tool.
5. **Themes PR:** ship the new theme set, retire old theme files, update `THEMES.md`, `CLAUDE.md`, `AGENTS.md`, `PRODUCT.md` (one agreed theme count).
6. **New content PRs:** added after the shell, per §9.
7. **Verification each step:** `bundle exec jekyll build` with `JEKYLL_ENV=production`, html-proofer, manual keyboard and mobile pass, Lighthouse before/after, and a diff of generated URLs.
8. **Launch:** each PR is reviewed and merged by Jamie (merge to `main` publishes the site). Work on a branch, so `main` stays live until each step is approved. Keep the previous stylesheet files in git history for rollback.

## 9. Open questions for Jamie

1. **What is the "new content"?** (Not specified. Options only as prompts, not decisions: a case-study-style "now/uses" page, a certifications or skills page, a redesigned résumé page, more guides, a homelab diagram.) This also affects the information architecture.
2. **Any template or past design docs to match?** I used the structure from your first message because none were provided.
3. **How many themes, and which moods?** Keep any of the current eight by name? Should the site follow the visitor's system light/dark preference by default?
4. **Does the terminal/CRT identity stay as an accent, or is it retired?** The interactive terminal (`terminal.js`) is a distinctive feature for a security/homelab portfolio.
5. **Primary audience for the home page:** employers first, learners first, or an even split (as `PRODUCT.md` says)?
6. **Contact:** keep the Formspree form on `/about/`? (Its endpoint is in `about.md`.)
7. **Privacy:** are there details currently on the site (email, location, school) you want removed or added in the new design?

## 10. Assumptions to confirm (I could not verify these from the repo)

1. **Hosting mode:** GitHub Pages builds from the `main` branch using the `github-pages` gem (classic "Deploy from a branch"). Evidence: `Gemfile` and the absence of any Pages-deploy workflow in `.github/workflows/` (only `link-checker.yml`). Please check Settings → Pages → Source. If it is "GitHub Actions", Approach C's hosting step becomes cheaper.
2. **Default theme:** `AGENTS.md` says Cyber Lab is the default. The code loads Cyber Lab's stylesheet but `theme-switcher.js` defaults visitors without a saved choice to Soft Matrix. I assumed this is a bug rather than intent. Which should win?
3. **Flash of wrong theme:** inferred from code only; I did not test it in a browser.
4. **Analytics, fonts, and third-party scripts:** I saw none in `default.html` besides Mermaid from a CDN (when `mermaid: true`), CodeMirror (bundled), and Formspree. I assume there is no analytics and no webfonts (body uses system fonts per `AGENTS.md`).
5. **Audience and goals:** the job-search goal comes from `index.md` and the `PRODUCT.md` audience statement; I assumed the rebuild should serve it.
6. **Out-of-repo dependencies:** `jamie-scott.vercel.app` is linked from the home page. I assumed it is a separate site that is out of scope.
7. **Unused or unreferenced assets** (some `img/*.webp`, `.claude/settings.json`, `_drafts/`) are assumed safe to leave alone.
8. **Local vs GitHub:** I assumed CRLF-only differences are just Windows checkout settings (confirmed there are no content differences).
9. **Sizes** quoted (lines, KB) are from the cloud clone of `main`; they are the same content as your local copy.
