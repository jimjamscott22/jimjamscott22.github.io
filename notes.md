---
layout: default
title: Notes
permalink: /notes/
description: "Technical knowledge base with notes on networking, security, programming, and various IT concepts."
mermaid: true
legacy_styles: false
---

{% assign note_cats = site.notes | map: "category" | uniq | sort | join: "," %}
{% assign note_types = site.notes | map: "type" | uniq | sort | join: "," %}

<header class="page-head">
  <h1>Knowledge base</h1>
  <p class="lead">Runbooks, how-tos, and technical notes from the lab.</p>
</header>

<div class="lab-filter">
  <div>
    <label for="wiki-search">Search notes</label>
    <input type="search" id="wiki-search" class="search-input" placeholder="Title, tag, or content" autocomplete="off">
  </div>
  {% include filter-row.html label="Category" class="wiki-filter-btn" attr="category" values=note_cats %}
  {% include filter-row.html label="Type" class="wiki-filter-btn" attr="type" values=note_types %}
  <p id="wiki-count" class="search-count" aria-live="polite"></p>
</div>

<h2 class="sr-only">All notes</h2>
<div class="rows" id="wiki-grid" data-wiki-data-url="{{ '/assets/data/wiki-data.json' | relative_url }}">
  {% for note in site.notes %}
  <article class="row row--entry wiki-card" data-category="{{ note.category | default: 'uncategorized' }}" data-type="{{ note.type }}" data-url="{{ note.url | relative_url }}" data-title="{{ note.title | downcase }}" data-tags="{{ note.tags | join: ',' | downcase }}">
    <span class="meta">{{ note.type | replace: "-", " " | capitalize }}<span class="sep">, </span><br>{{ note.category | capitalize }}</span>
    <div class="row-main">
      <h3><a class="title-link" href="{{ note.url | relative_url }}">{{ note.title }}</a></h3>
      <p>{{ note.description }}</p>
      {% include tag-list.html tags=note.tags %}
    </div>
  </article>
  {% endfor %}
</div>

<section class="section" aria-labelledby="pad-title">
  <h2 id="pad-title">Your notes</h2>
  <p class="muted">A scratchpad stored only in your browser. No sync, no server.</p>
  <div class="notes-panel" id="notes-app">
    <form id="note-form" class="note-form" autocomplete="off">
      <div><label for="note-title">Title</label><input id="note-title" name="note-title" type="text" maxlength="80" required></div>
      <div><label for="note-body">Body</label><textarea id="note-body" name="note-body" rows="4" required placeholder="Details, commands, links, or TODOs"></textarea></div>
      <div class="actions"><button type="submit" class="btn btn-primary note-submit">Save note</button><span id="note-status" class="term-status" role="status" aria-live="polite"></span></div>
    </form>
    <div>
      <div class="notes-list-header"><h3>Saved here</h3><span id="note-count" class="meta"></span></div>
      <div id="notes-list" class="notes-list" aria-live="polite"></div>
      <p id="notes-empty" class="muted">No notes yet.</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="scratch-title">
  <div class="section-head">
    <h2 id="scratch-title">Scratchpad</h2>
    <p>Rough thinking, fast sketches, and ideas that haven’t earned their own page yet.</p>
  </div>
  <div class="scratch">
    <figure class="scratch-diagram">
      <div class="mermaid">
flowchart TD
    A[💡 Idea Spark] --> B[Scope the Lab]
    B --> C[System Sketch]
    C --> D[Build MVP]
    D --> E[Test & Break]
    E --> F[Harden & Observe]
    F --> B
      </div>
      <figcaption>Low-friction visual thinking. If it survives iteration, it graduates to a project page.</figcaption>
    </figure>
    <div>
      <h3>Commands</h3>
      <dl class="cmds">
        <dt><code>ip a &amp;&amp; ip r</code></dt><dd>Quick sanity check on network state</dd>
        <dt><code>journalctl -u service --since "10 min ago"</code></dt><dd>Recent service logs</dd>
        <dt><code>git status &amp;&amp; git diff</code></dt><dd>Reality check before committing</dd>
      </dl>
      <h3>Ideas</h3>
      <ul>
        <li>Convert recurring diagrams into reusable templates</li>
        <li>Add a "threat-awareness" branch to app design flows</li>
        <li>Tie Scratchpad diagrams directly to project changelogs</li>
      </ul>
    </div>
  </div>
</section>

<script defer src="{{ '/assets/js/wiki.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/notes.js' | relative_url }}"></script>
