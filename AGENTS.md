# AGENTS.md

## Learned User Preferences

- Prefers the visual companion browser tool when making design decisions — show rendered mockups rather than describing options in text.
- Gives minimal verbal responses ("yes", "okay", "picked one") and relies on browser click events to communicate visual choices; always check `.events` file before interpreting a vague reply.
- Prefers the brainstorming skill's section-by-section approval flow for design work — present one section at a time and wait for confirmation before continuing.
- Image placement improvements on the site are a noted future task (deferred from the readability redesign session).

## Learned Workspace Facts

- Jekyll site hosted on GitHub Pages at jamielab.org (repo: jimjamscott22/jimjamscott22.github.io); uses kramdown as the Markdown processor.
- CSS architecture: `tokens.css` owns all colors and the shared type, space, shape and motion scales; `site.css` owns layout, typography and components, with no raw colors (one-off component sizes are fine); `syntax.css` and `print.css` cover code and print. Keep this split clean when editing styles.
- Themes: `light` and `dark` follow the OS by default; `amber` and `solarized` are opt-in. All are `data-theme` blocks in `tokens.css`, switched by `assets/js/theme-picker.js` and saved in `localStorage["jl-theme"]`. Details are in `THEMES.md`; run `bin/contrast-check` after color changes.
- Content collections: `_posts/`, `_notes/`, `_projects/`, `_info/`. Layouts are in `_layouts/` (`default`, `post`, `project`, `reference`), built from partials in `_includes/`.
- Mermaid.js loaded via CDN for diagrams; Giscus used for comments; interactive CLI terminal via `assets/js/terminal.js`.
- Approved design direction is Field Lab (`docs/redesign/design/`): no CRT frame, scanlines, noise, glow or typewriter effects.
- Body prose and headings use a proportional system font; monospace is kept for code blocks, nav links, badges, metadata and other UI labels.
- Code blocks have full syntax highlighting, colored per theme through the `--color-code-*` tokens, with dimmed italic comments.
