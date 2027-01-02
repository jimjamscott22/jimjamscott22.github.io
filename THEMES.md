# Themes

The site has four themes, all defined in `assets/css/tokens.css`.

| Theme | Id | Type | Mood |
|---|---|---|---|
| Light | `light` | light | Field Lab on a muted sage canvas, emerald accent |
| Dark | `dark` | dark | Field Lab on near-black blue-gray, emerald accent |
| Amber | `amber` | dark | Amber Phosphor: a warm monochrome CRT, cyan links |
| Solarized | `solarized` | dark | Solarized blue-green base, cream text, ochre accent |

"System" is the default. It follows the visitor's OS setting and only ever picks Light or Dark. Amber and Solarized appear only when a visitor chooses them.

## How it works

1. `_includes/theme-init.html` runs inline in `<head>`, before any stylesheet. It reads `localStorage["jl-theme"]`, sets `data-theme` on `<html>`, and updates the `theme-color` and `color-scheme` meta tags, so there is no flash on load.
2. `assets/css/tokens.css` holds one `:root[data-theme="<id>"]` block per theme. Switching changes an attribute, not a stylesheet.
3. `assets/js/theme-picker.js` runs the header picker, saves the choice, follows live OS changes while "System" is selected, syncs open tabs, and dispatches a `themechange` event. Mermaid diagrams re-render on that event.
4. The terminal's `theme <name>` command drives the same picker.
5. With JavaScript off, `:root:not([data-theme])` follows `prefers-color-scheme`.

The old `theme` and `lastDarkTheme` keys are removed on first visit and the visitor starts on "System".

## Token contract

Every theme block sets every one of these, plus `--shadow-1`, `--shadow-2` and `color-scheme` (`light` or `dark`):

- **Surfaces:** `--color-bg`, `--color-surface`, `--color-surface-raised`
- **Text:** `--color-text`, `--color-text-muted`
- **Borders:** `--color-border`, `--color-border-strong`
- **Accent:** `--color-accent`, `--color-accent-hover`, `--color-accent-contrast`, `--color-accent-tint`
- **Links and focus:** `--color-link`, `--color-link-visited`, `--color-focus`
- **Status:** `--color-success`, `--color-warning`, `--color-danger`, each with a `-tint`
- **Code:** `--color-code-bg`, `-text`, `-comment`, `-keyword`, `-string`, `-number`, `-function`, `-operator`, `-error`
- **Effects:** `--color-glow`, `--color-shadow`

Type, spacing, shape and motion tokens, and `--color-backdrop`, are shared by all themes. Values and notes are in `docs/redesign/design/tokens.md`.

## Changing or adding a theme

Change colors in `tokens.css` only. `site.css` must never contain a raw color.

After any color change, run `bin/contrast-check`. It fails if a pairing misses WCAG AA and rewrites `docs/redesign/contrast.md`.

To add a theme, add its token block, then add its id in:

- `_includes/theme-init.html` (`THEME_COLORS`, `VALID`)
- `assets/js/theme-picker.js` (`THEME_COLORS`, `VALID_PREFS`)
- `_includes/site-header.html` (the picker options)
- `assets/js/terminal.js` (the `theme` command and its help text)
- this file and `docs/redesign/design/tokens.md`

`THEME_COLORS` must match the theme's `--color-bg`. The light and dark values are repeated in the no-JavaScript fallback at the end of `tokens.css`; keep both copies the same.
