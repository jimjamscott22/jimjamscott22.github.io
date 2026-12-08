---
layout: project
title: ThreatStream Lite
permalink: /projects/threatstream-lite/
status: active
last_updated: 2026-01-15
tech_stack: [python, sqlite, rss, flask]
milestone_date: 2024-09-15
milestone_text: "Launched ThreatStream Lite threat intel aggregator"
weight: 5
description: "A lightweight Python and Flask threat intel aggregator that pulls RSS feeds and CISA advisories into SQLite, with search, severity filters and IOC tagging."  # DRAFT by Claude: Jamie to review
image: /img/threat_stream_dash.webp
image_alt: "ThreatStream Lite dashboard with alert totals, an alerts-over-time chart and a table of recent critical vulnerabilities"
image_width: 1600
image_height: 900
---

## Overview
Lightweight intel aggregator pulling feeds into a local DB with quick search and IOC tagging.

## Screenshot

<figure class="content-image content-image--wide">
  <img src="{{ "/img/threat_stream_dash.webp" | relative_url }}"
       alt="ThreatStream Lite dashboard listing 241 CISA alerts, with an alerts-over-time chart, a severity breakdown and a table of recent critical vulnerabilities"
       width="1600" height="900"
       loading="lazy"
       decoding="async">
  <figcaption>Dashboard interface showing threat intelligence aggregation</figcaption>
</figure>

<!-- TODO: add a "## Decisions" section here: 2-3 real tradeoffs made building this, with the option rejected and why -->

<!-- TODO: add a "## Lessons" section here: what you'd do differently -->
