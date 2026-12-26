---
layout: default
title: Blog
seo_title: "Homelab, Security & Networking Blog · Jamie Lab"
permalink: /blog/
description: "Short informational posts, lab notes, and technical writeups covering homelab, security, networking, and various tech experiments."
---

# Blog

Short informational posts, lab notes, and writeups. For a chronological view of all posts, see the [Archive](/archive/).

<figure class="content-image content-image--small">
  <img src="{{ "/img/blog-notebook.webp" | relative_url }}"
       alt="Glowing notebook and pen with technical sketches and an RSS symbol"
       width="512" height="512"
       loading="lazy" decoding="async" />
</figure>

<div class="blog-actions">
  <a href="{{ "/feed.xml" | relative_url }}" class="rss-link">
    <svg class="rss-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="6.18" cy="17.82" r="2.18"/>
      <path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9z"/>
    </svg>
    Subscribe via RSS
  </a>
</div>

{% if site.posts and site.posts.size > 0 %}

## Search posts

<div id="search-container" class="search-container" data-search-data-url="{{ '/assets/data/search-data.json' | relative_url }}">
  <div class="search-box">
    <input 
      type="text" 
      id="search-input" 
      class="search-input" 
      placeholder="Search posts by title, content, or tags..."
      aria-label="Search blog posts">
  </div>
  <div id="search-count" class="search-count"></div>
  <div id="search-results" class="search-results"></div>
</div>

<script defer src="{{ "/assets/js/search.js" | relative_url }}"></script>
<script defer src="{{ "/assets/js/tag-filter.js" | relative_url }}"></script>

## Browse by tag

{% assign tags_sorted = site.tags | sort %}
<div class="tag-filter-bar" id="tag-filter-bar">
  <button class="badge tag tag-filter-btn tag-filter-active" data-tag="all">all</button>
  {% for tag in tags_sorted %}
    {% assign tag_name = tag[0] %}
    <button class="badge tag tag-filter-btn" data-tag="{{ tag_name | slugify }}">{{ tag_name }}</button>
  {% endfor %}
</div>
<p class="tag-filter-status" id="tag-filter-status" aria-live="polite"></p>

## Latest posts

<div class="post-list" id="filtered-post-list">
  {% for post in site.posts %}
    {% include card-post.html post=post heading_level="h3" truncate_length=180 link_label="read →" %}
  {% endfor %}
</div>

## Tags

{% for tag in tags_sorted %}
  {% assign tag_name = tag[0] %}
  {% assign tag_posts = tag[1] %}

  <h3 id="tag-{{ tag_name | slugify }}">tag: {{ tag_name }}</h3>
  <div class="post-list">
    {% for post in tag_posts %}
      {% include card-post.html post=post heading_level="h4" include_data_tags=false show_tags=false truncate_length=140 link_label="open →" %}
    {% endfor %}
  </div>
{% endfor %}

{% else %}

No posts yet. Add your first one in `_posts/` and it’ll appear here automatically.

{% endif %}
