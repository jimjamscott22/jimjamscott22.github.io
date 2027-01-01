---
layout: default
title: Archive
permalink: /archive/
description: "Complete chronological archive of all blog posts, notes, and updates from Jamie Lab."
legacy_styles: false
---

<header class="page-head">
  <h1>Archive</h1>
  <p class="lead">Every post, by year. Looking for something specific? Try <a href="{{ '/blog/' | relative_url }}">searching the blog</a>.</p>
</header>

{% assign posts_by_year = site.posts | group_by_exp: "post", "post.date | date: '%Y'" %}
{% for year in posts_by_year %}
<details class="archive-year" data-year="{{ year.name }}" open>
  <summary class="archive-year-header"><h2>{{ year.name }}</h2><span class="meta">{{ year.items.size }} post{% if year.items.size != 1 %}s{% endif %}</span></summary>
  <ul class="archive-list">
    {% for post in year.items %}
    <li><span class="meta">{{ post.date | date: "%b %-d" }}</span><a class="title-link" href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
    {% endfor %}
  </ul>
</details>
{% endfor %}

<script defer src="{{ '/assets/js/archive.js' | relative_url }}"></script>
