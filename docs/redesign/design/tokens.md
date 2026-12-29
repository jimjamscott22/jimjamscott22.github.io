# Design Tokens — Field Lab (Approved)

**Direction:** A — Field Lab (approved Dec 28, 2026)  
**Scope:** Base `light` and `dark` themes for Phase 3. Personality themes arrive in Phase 6.  
**Accessibility:** All text, muted text, link, accent-on-contrast, and status combinations meet WCAG 2.2 AA contrast (≥ 4.5:1 for normal text, ≥ 3:1 for UI borders/indicators).

---

## Typography & Fluid Scale

- **Font pairing (O6):** System sans for headings and prose + system monospace for nav, badges, metadata, and code (zero webfont requests; self-hosted IBM Plex Mono WOFF2 subset optional later).
- **Body prose:** `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (`--leading-body: 1.65`)
- **Headings:** `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (`--leading-tight: 1.2`, letter-spacing `-0.02em`)
- **Monospace UI & code:** `ui-monospace, SFMono-Regular, "Cascadia Code", "Source Code Pro", Menlo, Consolas, monospace`

| Token | Value |
|---|---|
| `--step--1` | `clamp(0.8rem, 0.78rem + 0.1vw, 0.875rem)` |
| `--step-0` | `clamp(0.95rem, 0.92rem + 0.15vw, 1.05rem)` |
| `--step-1` | `clamp(1.15rem, 1.08rem + 0.35vw, 1.35rem)` |
| `--step-2` | `clamp(1.38rem, 1.26rem + 0.6vw, 1.7rem)` |
| `--step-3` | `clamp(1.66rem, 1.48rem + 0.9vw, 2.15rem)` |
| `--step-4` | `clamp(2rem, 1.72rem + 1.4vw, 2.75rem)` |

## Spacing, Shape & Motion

| Token | Value |
|---|---|
| `--space-1` … `--space-8` | `0.25rem`, `0.5rem`, `0.75rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, `4rem` |
| `--radius-sm` / `md` / `lg` | `4px` / `8px` / `12px` |
| `--motion-fast` / `base` | `120ms` / `220ms` |
| `--easing` | `cubic-bezier(0.2, 0.8, 0.2, 1)` |
| `--density` | `1` |

---

## Color Tokens (Dark & Light)

| Token | `dark` | `light` | Notes |
|---|---|---|---|
| `--color-bg` | `#0b0f12` | `#f7f8f7` | Page canvas; also `<meta name="theme-color">` |
| `--color-surface` | `#12181d` | `#ffffff` | Cards, header, panels |
| `--color-surface-raised` | `#192229` | `#eef2ef` | Pills, table headers, hover fills |
| `--color-text` | `#e6edf3` | `#141c18` | Primary text (> 15:1 contrast on bg) |
| `--color-text-muted` | `#9aa8b6` | `#4a5a52` | Secondary copy (> 6.5:1 on surface) |
| `--color-border` | `#26323c` | `#d5dfd8` | Hairline dividers & card borders |
| `--color-border-strong` | `#3b4d5c` | `#9fb3a6` | Hover borders, inputs, active boundaries |
| `--color-accent` | `#10b981` | `#047857` | Primary emerald accent (brand & buttons) |
| `--color-accent-hover` | `#34d399` | `#065f46` | Primary button hover |
| `--color-accent-contrast` | `#06130e` | `#ffffff` | Text on accent fill (> 5.5:1) |
| `--color-accent-tint` | `rgba(16, 185, 129, 0.12)` | `rgba(4, 120, 87, 0.08)` | Subtle accent surface tint |
| `--color-link` | `#34d399` | `#047857` | Inline links (> 5.3:1 on bg) |
| `--color-link-visited` | `#a78bfa` | `#5b21b6` | Visited links (> 6.8:1 on bg) |
| `--color-focus` | `#34d399` | `#047857` | 2px solid `:focus-visible` outline |
| `--color-success` | `#34d399` | `#047857` | Active status, tip callouts |
| `--color-success-tint` | `rgba(52, 211, 153, 0.12)` | `rgba(4, 120, 87, 0.10)` | Success badge/callout bg |
| `--color-warning` | `#fbbf24` | `#a16207` | Building status, warning callouts |
| `--color-warning-tint` | `rgba(251, 191, 36, 0.12)` | `rgba(161, 98, 7, 0.10)` | Warning badge/callout bg |
| `--color-danger` | `#f87171` | `#b91c1c` | Error/critical status, caution callouts |
| `--color-danger-tint` | `rgba(248, 113, 113, 0.12)` | `rgba(185, 28, 28, 0.10)` | Danger badge/callout bg |
| `--color-code-bg` | `#0d1318` | `#f0f4f1` | Code block background |
| `--color-code-text` | `#d6e3ee` | `#1b2822` | Default code token |
| `--color-code-comment` | `#7d8fa0` | `#5a6e63` | Dimmed italic comments |
| `--color-code-keyword` | `#38bdf8` | `#0369a1` | Keywords (cyan/blue) |
| `--color-code-string` | `#fb923c` | `#c2410c` | Strings (orange) |
| `--color-code-number` | `#c084fc` | `#7e22ce` | Numbers (purple) |
| `--color-code-function` | `#34d399` | `#047857` | Commands & functions (green) |
| `--color-code-operator` | `#fbbf24` | `#a16207` | Operators, flags & constants (amber) |
| `--color-code-error` | `#f87171` | `#b91c1c` | Syntax error token |
| `--shadow-1` | `0 2px 8px rgba(0, 0, 0, 0.35)` | `0 2px 8px rgba(20, 28, 24, 0.06)` | Resting card elevation |
| `--shadow-2` | `0 8px 24px rgba(0, 0, 0, 0.45)` | `0 8px 24px rgba(20, 28, 24, 0.10)` | Floating drawer / hover elevation |
