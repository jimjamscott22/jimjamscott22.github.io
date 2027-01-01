---
layout: default
title: Info
permalink: /info/
description: "In-depth technical information on various topics including Java ADTs, the OSI model, networking concepts, and more."
legacy_styles: false
---

{% assign info_cats = site.info | map: "category" | uniq | sort | join: "," %}

<header class="page-head">
  <h1>Info</h1>
  <p class="lead">Knowledge sheets for networking, programming, and more.</p>
</header>

<div class="lab-filter">
  <div>
    <label for="info-search">Search reference pages</label>
    <input type="search" id="info-search" class="search-input" placeholder="Title or tag" autocomplete="off">
  </div>
  {% include filter-row.html label="Category" class="info-filter-btn" attr="category" values=info_cats %}
  <p id="info-count" class="search-count" aria-live="polite"></p>
</div>

<h2 class="sr-only">All reference pages</h2>
{% assign info_sorted = site.info | sort_natural: "title" %}
<div class="rows" id="info-grid">
  {% for entry in info_sorted %}
  <article class="row row--entry info-card" data-category="{{ entry.category | default: 'uncategorized' }}" data-title="{{ entry.title | downcase }}" data-tags="{{ entry.tags | join: ',' | downcase }}">
    <span class="meta">{{ entry.category | capitalize }}</span>
    <div class="row-main">
      <h3><a class="title-link" href="{{ entry.url | relative_url }}">{{ entry.title }}</a></h3>
      <p>{{ entry.description }}</p>
      {% include tag-list.html tags=entry.tags %}
    </div>
  </article>
  {% endfor %}
</div>

<script defer src="{{ '/assets/js/info.js' | relative_url }}"></script>
