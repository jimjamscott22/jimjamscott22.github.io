---
layout: project
title: jamielab.org itself
permalink: /projects/jamielab-me/
status: active
last_updated: 2027-01-01
tech_stack: [jekyll, github-pages, css, javascript]
weight: 11
description: "This whole site: a Jekyll build constrained to only what GitHub Pages will run, with client-side search, four themes that start from your system setting, and CI that checks every link before it ships."
demo: https://jamielab.org/
repo: https://github.com/jimjamscott22/jimjamscott22.github.io
image: /img/jamielab_prototype.webp
image_alt: "Early prototype of the jamielab.org interface"
image_width: 1280
image_height: 1440
---

## Overview

This site is itself a project worth a page: a Jekyll static site on GitHub Pages, built entirely on the `github-pages` gem's plugin whitelist — no custom Ruby plugins, no build step beyond what `jekyll build` does out of the box — and yet it has client-side search, four themes with persistence, and a CI pipeline that fails the build on a broken link.

## Approach

**Content model:** four collections (`_posts`, `_projects`, `_notes`, `_info`) plus root-level pages for anything that isn't naturally a series. `post.html`, `project.html` and `reference.html` start from `layout: default` in their own front matter to inherit the page shell, and the pieces that repeat across pages (header, cards, badges, tag lists) live in `_includes/`.

**Search without a plugin:** GitHub Pages won't run arbitrary Jekyll plugins, so there's no server-side search index generator available. `assets/data/search-data.json` gets around that by being a `.json` file with empty front matter (`---\n---`), which is enough to make Jekyll run it through Liquid — a Liquid `for` loop over `site.posts` builds a static JSON array of every post's title, url, date, and stripped content at build time. `search.js` then `fetch()`es that file once and does the actual matching in the browser.

**Theme system:** one stylesheet, `tokens.css`, holds all four themes (light, dark, Amber and Solarized) as blocks of CSS custom properties, and switching changes a single `data-theme` attribute on `<html>`. A small inline script sets that attribute before the first paint, so there is no flash on load. `theme-picker.js` saves the choice in `localStorage` and follows the operating system's light/dark setting until you pick something else.

**CI:** `.github/workflows/link-checker.yml` runs `jekyll build` in production mode, then HTMLProofer against the output, on every push and PR — internal links, image `src`s, and script tags all get checked before anything merges.

## Result

A fully static site — no database, no server-side code beyond GitHub Pages' own Jekyll build — that still has real interactivity (search, an interactive terminal, a code playground with two language runtimes) and structural CI. Every one of the site's own "lab" features doubles as evidence for how the site itself works.

## Decisions

Empty-front-matter `.json` files for the search/site-data indexes instead of a Jekyll plugin — GitHub Pages' plugin whitelist doesn't include a search-index generator, and self-hosting the build (to unlock arbitrary plugins) would trade GitHub Pages' free, zero-maintenance hosting for something to operate. Pre-rendering the index as Liquid-templated JSON keeps the site 100% static while still getting real search.

Shared `_includes/` instead of self-contained layouts. The first version kept each layout readable top to bottom in one file and accepted some duplication while the design was still changing shape. Once cards, badges and tag lists appeared on several pages, one partial for each was easier to keep consistent.

## Lessons

Hand-written descriptions of the code drift. The repo's own contributor docs still said the site had five themes well after it had eight, and nothing failed when that happened. Where a fact can be derived (theme lists, collection counts), I'd generate it from the source of truth, the way the search index is generated, instead of restating it in prose.

HTMLProofer catching broken links before merge has been the most valuable piece of CI for the least effort. The gap is everything it can't see: JavaScript behavior. Several of the bugs written up on other project pages (the terminal XSS, the playground share links) were JS bugs that a green link check sailed past, so a small browser smoke test would be the next CI step.
