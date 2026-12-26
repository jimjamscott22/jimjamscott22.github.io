---
layout: default
title: Projects
seo_title: "Homelab, Security & Software Projects · Jamie Lab"
permalink: /projects/
description: "Explore CodeVault, Waypoint, and VillageSim alongside my developer tools, full-stack apps, and homelab projects."
---

# Projects

A rolling set of builds, tools, and lab experiments. Click a card to see how I built it.

{% assign all_projects = site.projects | sort: "weight" %}

{% assign tag_string = "" %}
{% for project in all_projects %}
  {% if project.tech_stack %}
    {% assign joined = project.tech_stack | join: "," %}
    {% assign tag_string = tag_string | append: joined | append: "," %}
  {% endif %}
{% endfor %}
{% assign all_tags = tag_string | split: "," | uniq | sort %}

<script defer src="{{ "/assets/js/tag-filter.js" | relative_url }}"></script>

## Filter by stack

<div class="tag-filter-bar" id="tag-filter-bar">
  <button class="badge tag tag-filter-btn tag-filter-active" data-tag="all">all</button>
  {% for tag in all_tags %}
    <button class="badge tag tag-filter-btn" data-tag="{{ tag | slugify }}">{{ tag }}</button>
  {% endfor %}
</div>
<p class="tag-filter-status" id="tag-filter-status" aria-live="polite"></p>

<div id="filtered-post-list">

<h2>Featured</h2>

<div class="card-grid">
  {% for project in all_projects %}
    {% if project.featured %}
      {% include card-project.html project=project size="feature" %}
    {% endif %}
  {% endfor %}
</div>

<h2>All projects</h2>

<div class="card-grid">
  {% for project in all_projects %}
    {% unless project.featured %}
      {% include card-project.html project=project size="feature" %}
    {% endunless %}
  {% endfor %}
</div>

</div>
