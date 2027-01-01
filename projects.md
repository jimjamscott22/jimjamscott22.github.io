---
layout: default
title: Projects
seo_title: "Homelab, Security & Software Projects · Jamie Lab"
permalink: /projects/
description: "Explore CodeVault, Waypoint, and VillageSim alongside my developer tools, full-stack apps, and homelab projects."
legacy_styles: false
---

{% assign all_projects = site.projects | sort: "weight" %}
{% assign project_tags = "" | split: "" %}
{% for project in all_projects %}
  {% if project.tech_stack %}{% assign project_tags = project_tags | concat: project.tech_stack %}{% endif %}
{% endfor %}

<header class="page-head">
  <h1>Projects</h1>
  <p class="lead">A rolling set of builds, tools, and lab experiments. Open one to see how I built it.</p>
</header>

{% include tag-filter.html tags=project_tags %}

<div id="filtered-post-list">
  <section class="section section--first" aria-labelledby="featured-title">
    <h2 id="featured-title">Featured</h2>
    <div class="card-grid card-grid--3">
      {% for project in all_projects %}
        {% if project.featured %}{% include card-project.html project=project size="feature" %}{% endif %}
      {% endfor %}
    </div>
  </section>

  <section class="section" aria-labelledby="all-projects-title">
    <h2 id="all-projects-title">All projects</h2>
    <div class="rows">
      {% for project in all_projects %}
        {% unless project.featured %}{% include card-project.html project=project size="row" %}{% endunless %}
      {% endfor %}
    </div>
  </section>
</div>

<script defer src="{{ "/assets/js/tag-filter.js" | relative_url }}"></script>
