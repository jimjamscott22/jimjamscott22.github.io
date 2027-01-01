---
layout: default
title: Timeline
permalink: /timeline/
description: "A chronological view of projects, blog posts, and technical milestones in the Jamie Lab journey."
legacy_styles: false
---

<header class="page-head">
  <h1>Timeline</h1>
  <p class="lead">Projects, posts, and milestones in the order they happened.</p>
  <p class="timeline-key"><span class="key key--post">Post</span><span class="key key--project">Project milestone</span></p>
</header>

<div class="timeline-container">
  <div class="timeline-entries">
    {% comment %} Render posts {% endcomment %}
    {% for post in site.posts %}
      <div class="timeline-entry timeline-entry--post" data-date="{{ post.date | date: '%Y-%m-%d' }}">
        <div class="timeline-content">
          <span class="meta badge-post">{{ post.date | date: "%b %-d" }}, post</span>
          <h3><a class="title-link" href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
          {% if post.description %}
            <p class="timeline-description">{{ post.description }}</p>
          {% endif %}
        </div>
      </div>
    {% endfor %}

    {% comment %} Render project milestones {% endcomment %}
    {% assign milestone_projects = site.projects | where_exp: "p", "p.milestone_date" %}
    {% for project in milestone_projects %}
      <div class="timeline-entry timeline-entry--project" data-date="{{ project.milestone_date }}">
        <div class="timeline-content">
          <span class="meta badge-project">{{ project.milestone_date | date: "%b %-d" }}, project</span>
          <h3><a class="title-link" href="{{ project.url | relative_url }}">{{ project.title }}</a></h3>
          {% if project.milestone_text %}
            <p class="timeline-description">{{ project.milestone_text }}</p>
          {% endif %}
        </div>
      </div>
    {% endfor %}
  </div>
</div>

<script defer src="{{ '/assets/js/timeline.js' | relative_url }}"></script>
