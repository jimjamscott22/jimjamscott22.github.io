---
layout: default
title: Home
seo_title: "Jamie Scott · Homelab, Security & Software Projects"
description: "Jamie Lab - Experiments, networks, homelab, and code. A personal cyber lab exploring security, networking, and software development."
legacy_styles: false
---

{% assign pinned = site.posts | where: "pinned", true %}
{% assign featured_projects = site.projects | where: "featured", true | sort: "weight" %}
{% assign reference = "" | split: "" %}
{% for name in site.data.home.reference %}
  {% assign ref_path = "_info/" | append: name | append: ".md" %}
  {% assign ref_page = site.info | where: "path", ref_path | first %}
  {% if ref_page %}{% assign reference = reference | push: ref_page %}{% endif %}
{% endfor %}

<header class="home-intro">
  <h1>Homelab and security guides, written from my own lab</h1>
  <p class="lead">I’m Jamie. I build self-hosted security tooling and full-stack apps, and document how they work. Follow a path below, or see what I’ve built.</p>
  <div class="actions">
    <a class="btn btn-primary" href="#learn">Pick a learning path</a>
    <a class="btn btn-secondary" href="#work">See my work</a>
  </div>
</header>

<section id="learn" aria-labelledby="learn-title">
  <div class="section-head">
    <h2 id="learn-title">Learning paths</h2>
    <a href="{{ '/blog/' | relative_url }}">All writing</a>
  </div>
  <div class="paths">
    {% for path in site.data.learning_paths %}
      {% include learning-path.html path=path %}
    {% endfor %}
  </div>
</section>

{% if pinned.size > 0 %}
<section class="section" id="latest-write-up" aria-labelledby="pinned-title">
  <div class="section-head">
    <h2 id="pinned-title">Start with these</h2>
  </div>
  <div class="card-grid">
    {% for post in pinned %}
      {% include card-guide.html item=post %}
    {% endfor %}
  </div>
</section>
{% endif %}

<section class="section" aria-labelledby="reference-title">
  <div class="section-head">
    <h2 id="reference-title">Lab reference</h2>
    <a href="{{ '/lab/' | relative_url }}">Everything in the lab</a>
  </div>
  <div class="ref-cols">
    <div>
      <h3>Notes</h3>
      {% assign home_notes = site.notes | sort_natural: "title" | slice: 0, 5 %}
      {% include ref-list.html items=home_notes %}
      <a href="{{ '/notes/' | relative_url }}">All {{ site.notes.size }} notes</a>
    </div>
    <div>
      <h3>Reference pages</h3>
      {% include ref-list.html items=reference %}
      <a href="{{ '/info/' | relative_url }}">All {{ site.info.size }} reference pages</a>
    </div>
  </div>
</section>

<section class="section" id="work" aria-labelledby="work-title">
  <div class="section-head">
    <h2 id="work-title">Work</h2>
    <a href="{{ '/projects/' | relative_url }}">All {{ site.projects.size }} projects</a>
  </div>
  <div class="card-grid card-grid--3">
    {% for project in featured_projects %}
      {% include card-project.html project=project size="compact" %}
    {% endfor %}
  </div>
</section>

<section class="section about-band" aria-labelledby="about-title">
  <img src="{{ '/img/pro-hacker-jamie-2.webp' | relative_url }}" alt="Jamie typing at a backlit keyboard in front of monitors showing code and network graphs" width="1024" height="1024" loading="lazy" decoding="async">
  <div>
    <h2 id="about-title">About Jamie</h2>
    <p>BA in Information Science from SUNY Oswego. Currently looking for an internship or entry-level role in security or software.</p>
    <div class="actions">
      <a class="btn btn-primary" href="{{ '/assets/files/resume.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">Résumé (PDF)</a>
      <a class="btn btn-secondary" href="{{ '/about/' | relative_url }}">Get in touch</a>
      <a class="btn btn-ghost" href="https://github.com/jimjamscott22">GitHub</a>
      <a class="btn btn-ghost" href="https://www.linkedin.com/in/jimjamscozz22/">LinkedIn</a>
      <a class="btn btn-ghost" href="https://jamie-scott.vercel.app/">IT Support &amp; Projects</a>
    </div>
  </div>
</section>
