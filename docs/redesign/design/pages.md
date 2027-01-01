# Page Mockups (Approved)

Approved Dec 31, 2026. Open `mockups/index.html` in a browser to switch page, width (360px / 1280px) and theme. The mockups load the real `tokens.css`, `site.css` and `syntax.css`, so they follow later token changes. `mockups/pages.css` holds the page styles that Phase 4 moves into `site.css`; sections already moved are then duplicated there. `mockups/mock.js` is mockup behavior only.

| Page | Pattern |
|---|---|
| Home | Intro, learning paths drawn as connected stops, pinned guides, lab reference lists, featured work, about band |
| Projects | Tags used by one project fold behind "more tags". Featured projects are cards, the rest are rows with a thumbnail when there is one |
| Case study | Header, then body at 68ch with a sticky side column (updated, tech, contents) |
| Blog | Search, tag filter, dated rows. The per-tag post listings at the bottom go away; `#tag-…` links must turn on the matching filter instead |
| Post | Same two-column reading layout as the case study, then related posts |
| About | Existing copy, stack and focus lists side by side, contact form, photos in a side column |

Below 900px the side column moves above the body and the contents list starts collapsed.

# Lab Page Mockups (Approved)

Approved Jan 1, 2027. Serve the repo root (`python3 -m http.server`) and open `docs/redesign/design/mockups/lab/index.html`; the playground needs a server to load its script. The pages are built HTML using the real CSS and JS.

| Page | Pattern |
|---|---|
| Lab hub | Three groups: try something, look something up, see what's running. Lists are filled from the collections and data files |
| Homelab | Rows with a thumbnail and status badge |
| Timeline | Same connected-stop line as the learning paths. Open dot is a post, filled dot is a project milestone. The Gantt chart is gone because it repeated the list |
| Archive | One collapsible block per year |
| Notes, Info | Search and filter block, then rows. Filter buttons come from the data, so none match nothing |
| Security tools | Same filter block, then cards |
| CVE tracker | Same filter block, then rows led by the CVSS score |
| Note and info pages | Two-column reading layout shared with posts (`_layouts/reference.html`) |
| Tools | One panel per tool |
| Playground | Editor and output side by side from 900px. Syntax colours follow the theme |

On phones the terminal button sits after the footer, because floating it covered text. Matrix rain is retired.
