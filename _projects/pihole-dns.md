---
layout: project
title: Pi-hole + DNS toys
permalink: /projects/pihole-dns/
status: active
last_updated: 2026-01-10
tech_stack: [pihole, dns, tailscale, doh]
milestone_date: 2024-07-20
milestone_text: "Deployed Pi-hole DNS sinkhole for network-wide ad blocking"
weight: 3
description: "Network-wide ad and tracker blocking with Pi-hole: StevenBlack blocklists, DNS-over-HTTPS and DNS-over-TLS trials, and dashboard tweaks for home and lab use."  # DRAFT by Claude: Jamie to review
image: /img/pihole_dash.webp
image_alt: "Pi-hole admin dashboard with 72,411 queries, 38.5% blocked, hourly query and client-activity charts, and query-type donut charts"
image_width: 1600
image_height: 900
---

## Overview
DNS sinkhole tests, DoH/DoT trials, and dashboard tweaks for home clients and lab guests.

## Screenshots

<div class="image-gallery">
  <figure>
    <img src="{{ "/img/blockliststats.webp" | relative_url }}" alt="Pi-hole query log listing recent DNS lookups from a laptop, with ad and tracking domains blocked and the rest allowed" width="1250" height="940" loading="lazy" decoding="async" />
    <figcaption>Query log: blocked vs. allowed lookups</figcaption>
  </figure>
  <figure>
    <img src="{{ "/img/piholepic.webp" | relative_url }}" alt="Pi-hole dashboard showing 7,149 queries from 14 clients, 5.1% blocked, and a 24-hour query graph" width="1600" height="522" loading="lazy" decoding="async" />
    <figcaption>Pi-hole metrics</figcaption>
  </figure>
</div>

<figure class="content-image">
  <img src="{{ "/img/piholepic2.webp" | relative_url }}" alt="Pi-hole DNS query metrics chart" width="1553" height="1600" loading="lazy" decoding="async" />
  <figcaption>DNS query metrics over time</figcaption>
</figure>

## Notes

### Blocklists
[StevenBlack hosts](https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts)

<!-- TODO: add a "## Decisions" section here: 2-3 real tradeoffs made building this, with the option rejected and why -->

<!-- TODO: add a "## Lessons" section here: what you'd do differently -->
