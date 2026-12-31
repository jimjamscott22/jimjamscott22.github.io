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

The light theme was softened on Dec 31, 2026 at Jamie's request: a muted sage canvas instead of near-white, with no pure white surfaces. Text colors were darkened to match, so every text and badge pairing still meets 4.5:1.

| Token | `dark` | `light` | Notes |
|---|---|---|---|
| `--color-bg` | `#0b0f12` | `#e4e9e5` | Page canvas; also `<meta name="theme-color">` |
| `--color-surface` | `#12181d` | `#eff2ef` | Cards, header, panels |
| `--color-surface-raised` | `#192229` | `#d9e1db` | Pills, table headers, hover fills |
| `--color-text` | `#e6edf3` | `#141c18` | Primary text (> 15:1 contrast on bg) |
| `--color-text-muted` | `#9aa8b6` | `#43524a` | Secondary copy |
| `--color-border` | `#26323c` | `#c2cdc5` | Hairline dividers & card borders |
| `--color-border-strong` | `#3b4d5c` | `#6f8578` | Hover borders, inputs, active boundaries |
| `--color-accent` | `#10b981` | `#04694d` | Primary emerald accent (brand & buttons) |
| `--color-accent-hover` | `#34d399` | `#034d39` | Primary button hover |
| `--color-accent-contrast` | `#06130e` | `#ffffff` | Text on accent fill (> 5.5:1) |
| `--color-accent-tint` | `rgba(16, 185, 129, 0.12)` | `rgba(4, 105, 77, 0.08)` | Subtle accent surface tint |
| `--color-link` | `#34d399` | `#04694d` | Inline links |
| `--color-link-visited` | `#a78bfa` | `#5b21b6` | Visited links (> 6.8:1 on bg) |
| `--color-focus` | `#34d399` | `#04694d` | 2px solid `:focus-visible` outline |
| `--color-success` | `#34d399` | `#04694d` | Active status, tip callouts |
| `--color-success-tint` | `rgba(52, 211, 153, 0.12)` | `rgba(4, 105, 77, 0.08)` | Success badge/callout bg |
| `--color-warning` | `#fbbf24` | `#7a450c` | Building status, warning callouts |
| `--color-warning-tint` | `rgba(251, 191, 36, 0.12)` | `rgba(122, 69, 12, 0.08)` | Warning badge/callout bg |
| `--color-danger` | `#f87171` | `#a51616` | Error/critical status, caution callouts |
| `--color-danger-tint` | `rgba(248, 113, 113, 0.12)` | `rgba(165, 22, 22, 0.08)` | Danger badge/callout bg |
| `--color-code-bg` | `#0d1318` | `#dfe6e1` | Code block background |
| `--color-code-text` | `#d6e3ee` | `#1b2822` | Default code token |
| `--color-code-comment` | `#7d8fa0` | `#4c5e54` | Dimmed italic comments |
| `--color-code-keyword` | `#38bdf8` | `#075985` | Keywords (cyan/blue) |
| `--color-code-string` | `#fb923c` | `#9a3412` | Strings (orange) |
| `--color-code-number` | `#c084fc` | `#6b21a8` | Numbers (purple) |
| `--color-code-function` | `#34d399` | `#04694d` | Commands & functions (green) |
| `--color-code-operator` | `#fbbf24` | `#7a450c` | Operators, flags & constants (amber) |
| `--color-code-error` | `#f87171` | `#a51616` | Syntax error token |
| `--shadow-1` | `0 2px 8px rgba(0, 0, 0, 0.35)` | `0 2px 8px rgba(20, 28, 24, 0.06)` | Resting card elevation |
| `--shadow-2` | `0 8px 24px rgba(0, 0, 0, 0.45)` | `0 8px 24px rgba(20, 28, 24, 0.10)` | Floating drawer / hover elevation |
