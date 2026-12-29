# Layout & Navigation Pattern — Sticky Top Bar (Approved)

**Pattern:** Option 1 — Sticky Top Bar + Centered Editorial Container (approved Dec 28, 2026)  
**Decision D2:** No `.terminal-frame`, no `jamielab@console` top bar, no `online` / `site.time` status, no `user: jamie` / `access: granted`, no noise/scanline overlays.

---

## Page Grid & Measure

- **Outer shell:** Vertical flex column (`min-height: 100dvh`), `<header>` sticky at top, `<main>` grows (`flex: 1`), `<footer>` at bottom.
- **Content container (`.site-container`):** `max-width: 1040px`, centered, horizontal padding `var(--space-4)` on mobile (`360px`) expanding to `var(--space-6)` on desktop (`1280px`).
- **Reading measure (`.prose`):** `max-width: 68ch` for long-form posts, guides, and case study copy.

## Primary Navigation

Five destinations in learners-first order (D3):

1. **Writing** (`/blog/`) — active on `/blog/` and `/archive/`
2. **Lab** (`/lab/`) — active on `/lab/`, `/playground/`, `/tools/`, `/cve-tracker/`, `/security-tools/`, `/homelab/`, `/timeline/`, `/notes/`, `/info/`
3. **Work** (`/projects/`) — active on `/projects/`
4. **About** (`/about/`) — active on `/about/`
5. **Résumé ↗** (`/assets/files/resume.pdf`, opens in new tab)

## Desktop (`≥ 768px`, tested at `1280px`)

- Sticky `60px` header (`position: sticky; top: 0; z-index: 40;`) with `--color-surface` background and `1px solid var(--color-border)` bottom border.
- **Left:** `› jamielab` wordmark link to `/` in monospace (`--color-accent` chevron + `--color-text` brand).
- **Center:** Horizontal inline nav list. Active item marked with `aria-current="page"`, bold text, and a `2px` bottom `--color-accent` indicator (not color alone — WCAG 1.4.1).
- **Right:** Compact `<select id="theme-select" data-theme-picker>` for `System / Light / Dark` with accessible label.

## Mobile (`< 768px`, tested at `360px`)

- Compact `56px` sticky header with `› jamielab` on the left and a compact theme picker + `Menu` toggle button (`min-height: 40px`, `aria-expanded`, `aria-controls="site-nav-drawer"`) on the right.
- Clicking `Menu` opens a clean full-width slide-down drawer directly under the header containing all 5 navigation links with generous touch targets (`min-height: 44px`).
- Pressing `Escape`, clicking outside, or widening the viewport closes the drawer and restores focus to the toggle button when appropriate.
- Without JS, the nav remains accessible.

## Footer

- Clean single-row (wrapping on mobile) footer separated by `1px solid var(--color-border)`.
- **Left:** `jamielab.org · Experiments. Networks. Homelab. Code.`
- **Right:** Links to RSS (`/feed.xml`), GitHub (`https://github.com/jimjamscott22`), and Lab (`/lab/`).
- No `site.time`, no fake `online` status.

## Accessibility

- `.skip-link` ("Skip to content") visually hidden until focused, jumps to `#main-content`.
- `:focus-visible` shows `2px solid var(--color-focus)` with `2px` offset on every interactive element.
- `prefers-reduced-motion: reduce` disables transitions and animations.
