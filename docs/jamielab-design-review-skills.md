# Design Review Skills for jamielab.me

Skills from [skills.sh](https://www.skills.sh/) for reviewing the jamielab.me design and improving its themes.

---

## Top pick: Impeccable (`pbakaus/impeccable`)

A design toolkit with separate commands for critiquing a site and for improving its themes. About 448K installs, 119K GitHub stars.

```bash
npx skills add https://github.com/pbakaus/impeccable --skill impeccable
npx skills add https://github.com/pbakaus/impeccable --skill critique
```

### `critique`: the review
- Runs two separate reviews so neither biases the other.
- Scores 10 areas: visual hierarchy, information architecture, emotional resonance, discoverability, composition, typography, color strategy, state handling, microcopy, and affordance.
- Checks for "AI slop" tells like generic gradients, default glassmorphism, and template-looking layouts.
- Outputs a list of issues ranked by impact, each with a concrete fix.

### Theme commands: the improvements
| Command | What it does |
|---|---|
| `colorize` | Works on color and palette |
| `typeset` | Works on fonts and typography |
| `bolder` / `quieter` | Turns the overall style up or down |
| `polish` | Handles the final details |

It reads existing design tokens and can use a `DESIGN.md`, so it builds on the shared look of the jamielab.me tools instead of replacing it.

---

## Add-on: Web Design Reviewer (`github/awesome-copilot`)

Looks for practical problems rather than judging taste. About 14.7K installs.

```bash
npx skills add https://github.com/github/awesome-copilot --skill web-design-reviewer
```

- Checks for layout overflow, broken breakpoints, alignment problems, and contrast failures.
- Tests at four widths: mobile (375px), tablet (768px), desktop (1280px), and wide (1920px).
- Needs the site running (local dev server, staging, or production) and access to the source code.
- Fixes each issue in the code and takes before/after screenshots.

---

## Security check before installing

| Skill | Gen Agent Trust Hub | Socket | Snyk |
|---|---|---|---|
| Impeccable (`critique`) | PASS | WARN | WARN |
| web-design-reviewer | PASS | PASS | WARN |

Impeccable's setup also downloads a helper program the first time it runs. That's probably harmless, but look at the repo before installing.

---

## Suggested workflow

1. **Critique:** run `critique` on jamielab.me to get the ranked list of issues.
2. **Improve:** use `colorize` and `typeset` (plus `bolder`/`quieter`/`polish` as needed) on whatever it flags.
3. **Verify:** finish with `web-design-reviewer` to catch anything that broke across screen sizes.
