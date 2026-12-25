# Lighthouse Baseline (Phase 0)

Recorded against `main` (`b94ed0f`) on 2026-12-25 via local `JEKYLL_ENV=production bundle exec jekyll build` served over `127.0.0.1` using Lighthouse CLI (`--form-factor=mobile`, headless Chrome 158).

| Page | URL | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | `/` | 80 | 100 | 100 | 100 | 1.5 s | 1.5 s | 0.449 | 0 ms |
| Post | `/blog/2026/01/18/vaultwarden-backup-solution/` | 79 | 100 | 100 | 100 | 1.5 s | 1.5 s | 0.446 | 70 ms |
| Case study | `/projects/waypoint/` | 80 | 100 | 100 | 100 | 1.5 s | 1.5 s | 0.447 | 0 ms |

## Notes

- All three baseline pages currently have a high mobile CLS (~0.45), driven by the mobile navigation panel collapsing after initial paint in `assets/js/main.js` and the deferred theme stylesheet swap in `assets/js/theme-switcher.js`.
- Acceptance target (SPEC §7.7): Accessibility ≥ 95, Performance no worse than this baseline, CLS < 0.1.
