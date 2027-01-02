# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies
bundle install

# Local development server (with live reload)
bundle exec jekyll serve

# Production build
bundle exec jekyll build

# Link/HTML validation (same as CI)
bundle exec jekyll build JEKYLL_ENV=production
bundle exec htmlproofer ./_site --disable-external --allow-hash-href

# Redesign checks (run after a build, except contrast-check)
bin/url-parity       # every baseline URL still exists
bin/selector-check   # every selector the JS queries exists in the built pages
bin/contrast-check   # every theme passes WCAG AA; rewrites docs/redesign/contrast.md
```

CI runs link checking via `.github/workflows/link-checker.yml` on every push to `main` and all PRs.

## Architecture

This is a Jekyll static site deployed to GitHub Pages at `jamielab.org`. It uses the `github-pages` gem (not a custom Jekyll version), so only GitHub Pages-supported plugins are available.

### Collections

Defined in `_config.yml`:
- `_posts/` — Blog posts, permalink `/blog/:year/:month/:day/:title/`
- `_projects/` — Project showcases, permalink `/projects/:name/`
- `_notes/` — Technical reference notes, permalink `/notes/:name/`
- `_info/` — Educational reference pages (algorithms, data structures, git, design patterns), permalink `/info/:name/`

`pages` collection is defined in `_config.yml` for scoped defaults; most site pages are root-level `.md` files (e.g. `playground.md`, `tools.md`).

`future: true` is set, so future-dated posts are included in builds.

### Navigation

The sticky header (`_includes/site-header.html`) has five destinations: Writing (`/blog/`), Lab (`/lab/`), Work (`/projects/`), About (`/about/`) and Résumé (a direct PDF link), plus the theme picker. Below 768px the links move into a menu drawer run by `main.js`. `lab.md` is a hub page linking to the individual lab surfaces (playground, tools, CVE tracker, security tools, homelab, timeline, notes, info); those pages are not listed in the header. Active-state highlighting uses `aria-current="page"`, computed from `include.current_path`; update those checks if a new page should belong to one of the five sections.

### Layouts

Layouts in `_layouts/` build on shared partials in `_includes/`:
- `default.html` — Master layout: page shell and cache busting via git revision. `_includes/head.html` holds SEO meta tags (Open Graph, Twitter Cards, JSON-LD), stylesheets and the RSS link; `_includes/scripts.html` holds scripts and Mermaid
- `post.html` — Extends default: reading time (word count ÷ 200), tag links, Giscus comments (GitHub Discussions), Schema.org BlogPosting markup
- `reference.html` — Extends default: pages in `_notes/` and `_info/`. Shows the title, description, date and tags from front matter, so the Markdown starts at the intro with no `# H1`

### CSS Architecture

`tokens.css` owns every color and the shared type, space, shape and motion scales; `site.css` owns layout, typography and components. `site.css` must never contain a raw color, and uses the scales where one fits; one-off component sizes are fine. `syntax.css` maps Rouge classes to the code tokens, and `print.css` holds print rules. Every page loads all four. Keep this split when editing styles.

### Theme System

Four themes: `light` and `dark` (the "System" default follows the OS), plus `amber` and `solarized`, which visitors choose. Each is a `:root[data-theme="…"]` block in `tokens.css`. `_includes/theme-init.html` sets the theme before first paint, and `assets/js/theme-picker.js` handles the picker and saves to `localStorage["jl-theme"]`. See `THEMES.md` for the token contract and the places to update when adding a theme. Run `bin/contrast-check` after any color change; it must pass WCAG AA.

### JavaScript

Most JS is static in `assets/js/` — no bundler. Exception: `playground.js` imports pre-bundled `playground-cm.bundle.js` (CodeMirror). Key files:
- `loader.js` — Terminal-style loading states (`window.TermLoader`): page-transition bar on internal link clicks, inline `> label... |` spinners via `inline()`/`wrap()`, `ticker()` for custom elements. Respects `prefers-reduced-motion`; styles are in `site.css`. Callers feature-check `window.TermLoader`.
- `search.js` — Client-side content search
- `theme-picker.js` — Theme picker, OS sync, `themechange` event
- `notes.js` — Notes with `localStorage` persistence
- `terminal.js` — Terminal emulation
- `playground.js` — Interactive demos
- `tools.js` — Utility tools
- `code-copy.js` — Copy-to-clipboard for code blocks

### Serverless API (Optional)

`/api/create-project.js` — A serverless function for an admin project-creation interface. Integrates with the GitHub API to create `_projects/*.md` files. Can be deployed to Vercel or Netlify. Not required for the main site to function.

The admin UI (`project-admin.md`, `assets/js/project-admin.js`) is excluded from the Jekyll build by default (see `exclude:` in `_config.yml`) — it's a public token prompt with nowhere to post to until `project_admin_api_url` is set and the serverless function above is deployed. Remove both entries from `exclude:` only once that backend is actually live.

### Content Front Matter

Posts support: `title`, `tags`, `excerpt_separator: <!--more-->`.
Layouts derive reading time and structured data automatically from content.

### Gotchas

- Markdown processor is kramdown (Rouge highlighter)
- Mermaid diagrams loaded via CDN
- Local validation: `gem install html-proofer` if not already available
- Ruby 3+ requires `webrick` gem (already in Gemfile) for `jekyll serve`
