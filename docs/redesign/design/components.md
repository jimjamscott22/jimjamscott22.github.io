# Component Specifications — Field Lab (Approved)

**Scope:** All shared UI components in `assets/css/site.css` and `_includes/` (approved Dec 28, 2026). All values reference tokens from `tokens.md` only.

---

## 1. Buttons (`.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`)

- **Typography:** `--font-mono`, `--step--1`, `font-weight: 600` (primary) / `500` (secondary/ghost).
- **Geometry:** `padding: 0.5rem 0.95rem`, `border-radius: var(--radius-sm)`, `min-height: 38px`.
- **Primary:** `--color-accent` bg, `--color-accent-contrast` text; hover shifts to `--color-accent-hover`.
- **Secondary:** `--color-surface-raised` bg, `--color-text` text, `1px solid var(--color-border)`; hover shifts border to `--color-border-strong`.
- **Ghost:** Transparent bg, `--color-text-muted` text; hover fills `--color-surface-raised` and `--color-text`.
- **States:** `:active` translates `1px` down (disabled under reduced motion); `:focus-visible` shows `2px solid var(--color-focus)` with `2px` offset; `:disabled` sets `opacity: 0.5; cursor: not-allowed`.

## 2. Links

- Inline links use `--color-link`, `text-decoration: underline`, `text-underline-offset: 3px`, `text-decoration-thickness: 1px`.
- Hover thickens underline to `2px`.
- Visited links use `--color-link-visited`.
- `:focus-visible` adds `2px solid var(--color-focus)` outline with `2px` offset and `2px` radius.

## 3. Cards (`.card`, `card-project.html`, `card-post.html`, `card-guide.html`)

- Background `--color-surface`, `1px solid var(--color-border)`, `border-radius: var(--radius-md)`, `padding: calc(var(--space-5) * var(--density))`, `box-shadow: var(--shadow-1)`.
- Hover transitions border to `--color-border-strong` and elevates shadow slightly.
- Preserves JS selector contract classes: `.post-item`, `data-tags`, `.card-header`, `.card-meta`, `.card-links`, `.card-link`, `.post-meta`, `.post-excerpt`.
- Guide / learning-path cards add a `3px solid var(--color-accent)` left border accent.

## 4. Status Badges (`.badge.status`, `status-badge.html`)

- Pill shape (`border-radius: 999px`), `--font-mono`, `0.75rem`, inline-flex with a `6px` status dot + label.
- `active` / `live` / `completed`: `--color-success` on `--color-success-tint`.
- `building` / `in-progress` / `wip`: `--color-warning` on `--color-warning-tint`.
- `archived` / `paused`: `--color-text-muted` on `--color-surface-raised`.
- `critical` / `deprecated`: `--color-danger` on `--color-danger-tint`.

## 5. Tags & Filter Pills (`.badge.tag`, `.tag-filter-btn`, `tag-list.html`)

- Static tag chip: `--color-surface-raised`, `--color-text-muted`, `border-radius: var(--radius-sm)`, `--font-mono`, `0.75rem`.
- Interactive filter pill (`.tag-filter-btn`, `.info-filter-btn`, `.wiki-filter-btn`, `.tool-cat-btn`, `.tool-cost-btn`, `.cve-sev-btn`, `.cve-status-btn`): hover uses `--color-border-strong` and `--color-text`; active (`.active` or `[aria-pressed="true"]`) uses `--color-accent` bg + `--color-accent-contrast` text.

## 6. Tables

- Wrapped or overflow-auto horizontally so tables never break `360px` layouts.
- Surface background, `1px solid var(--color-border)` outer frame and row hairlines, `--color-surface-raised` uppercase mono `<thead>`.

## 7. Callouts (`.callout`, `.callout-info`, `.callout-warning`, `.callout-danger`)

- `1px solid var(--color-border)` with `3px` semantic left border (`--color-accent`, `--color-warning`, `--color-danger`) and matching subtle tint background (`--color-*-tint`).

## 8. Code Blocks & Inline Code

- Inline `<code>`: `--font-mono`, `0.88em`, `--color-surface-raised` bg, `0.15em 0.4em` padding, `var(--radius-sm)` radius.
- Fenced `.highlight` / `<pre>`: `--color-code-bg`, `1px solid var(--color-border)`, `3px solid var(--color-accent)` left accent bar, `var(--radius-md)` radius, horizontal scroll.
- Rouge syntax tokens in `assets/css/syntax.css` map strictly to `--color-code-*` custom properties.
- `.code-copy-button` sits top-right in mono with `--color-surface-raised` bg and accessible focus ring.

## 9. Form Controls

- Inputs, textareas, selects: `--color-surface` bg, `--color-text` text, `1px solid var(--color-border)`, `var(--radius-sm)` radius, `0.55rem 0.75rem` padding.
- Hover: `--color-border-strong`. Focus: `--color-accent` border + `2px solid var(--color-focus)` outline.
- Error (`[aria-invalid="true"]` / `.is-error`): `--color-danger` border + helper message in `--color-danger`.

## 10. 404 Page (Phase 3 Proof Page)

- Migrated with `legacy_styles: false`.
- Uses the Sticky Top Bar shell, `ERROR 404` mono eyebrow in `--color-accent`, clear heading (`Page not found`), concise recovery copy, and primary/secondary action buttons to Home, Writing, Lab, and Work.
