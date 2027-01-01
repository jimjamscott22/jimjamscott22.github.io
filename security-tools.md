---
layout: default
title: Security Tools
permalink: /security-tools/
description: "A curated catalog of the security tools I use and recommend — recon, scanning, exploitation, web, forensics, and more."
legacy_styles: false
---

{% assign tool_cats = site.data.security_tools | map: "category" | uniq | sort | join: "," %}
{% assign tool_costs = site.data.security_tools | map: "cost" | uniq | sort | join: "," %}

<header class="page-head">
  <h1>Security tools</h1>
  <p class="lead">Tools I reach for and recommend.</p>
</header>

<div class="lab-filter">
  <div>
    <label for="tool-search">Search tools</label>
    <input type="search" id="tool-search" class="search-input" placeholder="Name or tag" autocomplete="off">
  </div>
  {% include filter-row.html label="Category" class="tool-cat-btn" attr="category" values=tool_cats %}
  {% include filter-row.html label="Cost" class="tool-cost-btn" attr="cost" values=tool_costs %}
  <p id="tool-count" class="search-count" aria-live="polite"></p>
</div>

<h2 class="sr-only">All tools</h2>
<div class="card-grid" id="tool-grid">
  {% assign tools = site.data.security_tools | sort: "name" %}
  {% for tool in tools %}
  <article class="card tool-card" data-category="{{ tool.category | default: 'misc' | downcase }}" data-cost="{{ tool.cost | default: 'unknown' | downcase }}" data-name="{{ tool.name | downcase }}" data-tags="{{ tool.tags | join: ',' | downcase }}">
    <header class="card-header"><h3><a href="{{ tool.url }}" target="_blank" rel="noopener noreferrer">{{ tool.name }} <span aria-hidden="true">↗</span></a></h3><span class="meta">{{ tool.category | capitalize }}</span></header>
    <p>{{ tool.summary }}</p>
    {% include tag-list.html tags=tool.tags %}
    <div class="card-links"><span class="meta">{{ tool.cost | replace: "-", " " | capitalize }}, {{ tool.platform }}</span></div>
  </article>
  {% endfor %}
</div>

<script defer src="{{ '/assets/js/security-tools.js' | relative_url }}"></script>
