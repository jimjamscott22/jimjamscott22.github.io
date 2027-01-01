---
layout: default
title: Lab
permalink: /lab/
description: "Hub for the experimental corners of the site: code playground, browser tools, CVE tracker, security tools catalog, homelab, timeline, notes, and reference info."
legacy_styles: false
---

<header class="page-head">
  <h1>Lab</h1>
  <p class="lead">The experimental side of the site: interactive tools, reference material, and the homelab itself.</p>
</header>

<section aria-labelledby="try-title">
  <h2 id="try-title" class="sr-only">Try something</h2>
  <div class="lab-try">
    <article class="lab-panel lab-panel--play">
      <h3><a class="title-link" href="{{ '/playground/' | relative_url }}">Code Playground</a></h3>
      <p>Write, run, and share JavaScript and Python directly in your browser.</p>
      <div class="lab-screen" aria-hidden="true">
        <pre><span class="k">def</span> <span class="f">hosts</span>(bits):
    <span class="k">return</span> <span class="n">2</span> ** (<span class="n">32</span> - bits) - <span class="n">2</span>

<span class="f">print</span>(<span class="f">hosts</span>(<span class="n">24</span>))</pre>
        <pre class="lab-screen-out">254</pre>
      </div>
      <a class="btn btn-primary" href="{{ '/playground/' | relative_url }}">Open playground</a>
    </article>
    <article class="lab-panel">
      <h3><a class="title-link" href="{{ '/tools/' | relative_url }}">Tools</a></h3>
      <p>Utilities that run entirely in your browser. No data is sent anywhere.</p>
      <ul class="ref-list">
        <li><a class="title-link" href="{{ '/tools/' | relative_url }}#password-generator"><span>Password generator</span></a></li>
        <li><a class="title-link" href="{{ '/tools/' | relative_url }}#encoder"><span>Text encoder and decoder</span></a></li>
        <li><a class="title-link" href="{{ '/tools/' | relative_url }}#hash-generator"><span>Hash generator</span></a></li>
        <li><a class="title-link" href="{{ '/tools/' | relative_url }}#ascii-art"><span>ASCII art generator</span></a></li>
      </ul>
      <a class="btn btn-secondary" href="{{ '/tools/' | relative_url }}">Browse tools</a>
    </article>
  </div>
</section>

<section class="section" aria-labelledby="look-title">
  <h2 id="look-title">Look something up</h2>
  <div class="ref-cols">
    <div>
      <h3>Notes</h3>
      <p class="muted">Runbooks, how-tos, and quick notes.</p>
      {% assign lab_notes = site.notes | sort: "date" | reverse | slice: 0, 3 %}
      {% include ref-list.html items=lab_notes %}
      <a href="{{ '/notes/' | relative_url }}">All {{ site.notes.size }} notes</a>
    </div>
    <div>
      <h3>Reference pages</h3>
      <p class="muted">In-depth sheets on networking and programming.</p>
      {% assign lab_info = site.info | sort: "date" | reverse | slice: 0, 3 %}
      {% include ref-list.html items=lab_info %}
      <a href="{{ '/info/' | relative_url }}">All {{ site.info.size }} reference pages</a>
    </div>
    <div>
      <h3>Security tools</h3>
      <p class="muted">The tools I use and recommend.</p>
      <ul class="ref-list">
        {% assign lab_tools = site.data.security_tools | sort: "name" | slice: 0, 3 %}
        {% for t in lab_tools %}<li><a class="title-link" href="{{ t.url }}" target="_blank" rel="noopener noreferrer"><span>{{ t.name }}</span><span class="meta">{{ t.category }}</span></a></li>{% endfor %}
      </ul>
      <a href="{{ '/security-tools/' | relative_url }}">All {{ site.data.security_tools.size }} tools</a>
    </div>
    <div>
      <h3>CVE tracker</h3>
      <p class="muted">Vulnerabilities I’m researching, patching, or mitigating.</p>
      <ul class="ref-list">
        {% assign lab_cves = site.data.cves | sort: "date" | reverse | slice: 0, 3 %}
        {% for c in lab_cves %}<li><a class="title-link" href="{{ '/cve-tracker/' | relative_url }}"><span>{{ c.title }}</span><span class="meta">{{ c.severity }}</span></a></li>{% endfor %}
      </ul>
      <a href="{{ '/cve-tracker/' | relative_url }}">All {{ site.data.cves.size }} CVEs</a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="runs-title">
  <h2 id="runs-title">See what’s running</h2>
  <div class="rows">
    <article class="row row--project">
      <div class="row-main">
        <h3><a class="title-link" href="{{ '/homelab/' | relative_url }}">Homelab</a></h3>
        <p>Pi-hole DNS, a Tailscale mesh, network infrastructure, and the self-hosted apps on top.</p>
        <div class="card-links"><a class="card-link" href="{{ '/homelab/' | relative_url }}">View homelab →</a></div>
      </div>
      <img class="row-thumb" src="{{ '/img/network_topology_var.webp' | relative_url }}" alt="Homelab network diagram with a firewall, managed switch, Raspberry Pi and NAS" width="1024" height="1024" loading="lazy" decoding="async">
    </article>
    <article class="row row--project">
      <div class="row-main">
        <h3><a class="title-link" href="{{ '/timeline/' | relative_url }}">Timeline</a></h3>
        <p>Projects, blog posts, and milestones in the order they happened.</p>
        <div class="card-links"><a class="card-link" href="{{ '/timeline/' | relative_url }}">View timeline →</a></div>
      </div>
    </article>
  </div>
</section>

<p class="lab-hint">There’s a small terminal on every page. Press <kbd>Ctrl</kbd> + <kbd>`</kbd> to open it, then type <code>help</code>.</p>
