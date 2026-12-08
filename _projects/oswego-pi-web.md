---
layout: project
title: Oswego Pi Web
permalink: /projects/oswego-pi-web/
status: active
last_updated: 2026-01-01
tech_stack: [html, css, linux, apache, raspberry-pi]
weight: 0
featured: false
description: "My first deployed site: a static HTML/CSS coursework page served by Apache from ~/public_html on a shared SUNY Oswego Raspberry Pi, with real Linux permissions."  # DRAFT by Claude: Jamie to review
image: /img/oswego_server_homepage.webp
image_alt: "Coursework homepage on the SUNY Oswego Raspberry Pi server, with buttons linking to lab pages"
image_width: 1600
image_height: 900
demo: https://www.cs.oswego.edu/~jscott21/coursework/ISC250/index.html
---

## Overview

My first deployed website, hosted on a SUNY Oswego Raspberry Pi server. Built
to understand real-world hosting, Linux permissions, and serving content
outside my local lab — the step between "runs on my machine" and "runs on
someone else's server that I don't fully control."

<figure class="content-image content-image--wide">
  <img src="{{ "/img/oswego_server_homepage.webp" | relative_url }}" alt="Coursework homepage titled Welcome to My Website!, with buttons linking to five lab pages, HACK250 and a final project" width="1600" height="900" loading="lazy" decoding="async" />
  <figcaption>The site's homepage, live on the department Pi</figcaption>
</figure>

## What it is

- Static HTML/CSS coursework site
- Deployed to a shared Raspberry Pi running Apache under `~/public_html`
- First time working with real Linux file permissions and a server I didn't
  own or configure from scratch

<!-- TODO: add a "## Decisions" section here: 2-3 real tradeoffs made building this, with the option rejected and why -->

<!-- TODO: add a "## Lessons" section here: what you'd do differently -->
