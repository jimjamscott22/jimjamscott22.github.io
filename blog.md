---
layout: default
title: Blog
seo_title: "Homelab, Security & Networking Blog · Jamie Lab"
permalink: /blog/
description: "Short informational posts, lab notes, and technical writeups covering homelab, security, networking, and various tech experiments."
legacy_styles: false
---

{% assign post_tags = "" | split: "" %}
{% for post in site.posts %}
  {% if post.tags %}{% assign post_tags = post_tags | concat: post.tags %}{% endif %}
{% endfor %}

<header class="page-head">
  <h1>Blog</h1>
  <p class="lead">Short informational posts, lab notes, and writeups.</p>
  <div class="actions">
    <a class="btn btn-secondary" href="{{ '/feed.xml' | relative_url }}">Subscribe via RSS</a>
    <a class="btn btn-ghost" href="{{ '/archive/' | relative_url }}">Archive by year</a>
  </div>
</header>

{% if site.posts.size > 0 %}
<h2 class="sr-only">Posts</h2>

<div class="blog-tools" id="search-container" data-search-data-url="{{ '/assets/data/search-data.json' | relative_url }}">
  <div>
    <label for="search-input">Search posts</label>
    <input type="search" id="search-input" class="search-input" placeholder="Title, content, or tag" autocomplete="off">
  </div>
  <p id="search-count" class="search-count" aria-live="polite"></p>
  <div id="search-results" class="search-results"></div>
</div>

<div id="post-browser">
  {% include tag-filter.html tags=post_tags %}
  <div class="rows" id="filtered-post-list">
    {% for post in site.posts %}
      {% include card-post.html post=post %}
    {% endfor %}
  </div>
</div>

<script defer src="{{ "/assets/js/search.js" | relative_url }}"></script>
<script defer src="{{ "/assets/js/tag-filter.js" | relative_url }}"></script>
{% else %}
<p>No posts yet.</p>
{% endif %}
