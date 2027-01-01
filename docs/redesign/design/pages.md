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
