---
layout: default
title: About
seo_title: "About Jamie Scott: Homelab & Security Student · Jamie Lab"
permalink: /about/
description: "Learn about Jamie Scott, a cybersecurity enthusiast and homelab operator studying Information Science at SUNY Oswego, building secure self-hosted systems and software."
legacy_styles: false
---

<div class="about-grid">
  <div>
    <header class="page-head">
      <h1>About Jamie</h1>
      <p class="lead">Curious, technical, and usually building or breaking something in the homelab. I also love dogs and physical fitness.</p>
      <p>I recently graduated with my BA in Information Science at SUNY Oswego, in Oswego, NY.</p>
      <p>I like building all different types of software projects, some of which can be displayed on the <a href="{{ '/projects/' | relative_url }}">Projects</a> page. I also enjoy practical security, network tinkering, and lightweight automation. This site is the public scratchpad for what is running, what broke, and what might get deployed next.</p>
      <div class="actions">
        <a class="btn btn-primary" href="{{ '/assets/files/resume.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">Résumé (PDF)</a>
        <a class="btn btn-secondary" href="#contact">Send a message</a>
      </div>
    </header>

    <div class="about-lists">
      <section>
        <h2>Stack &amp; tools</h2>
        <ul>
          <li>pfSense, VLANs, WireGuard/Tailscale</li>
          <li>Linux, Docker, k3s, IaC in Ansible/Terraform lite</li>
          <li>Prometheus, Grafana, simple scripts in Python/Bash</li>
        </ul>
      </section>
      <section>
        <h2>Focus areas</h2>
        <ul>
          <li>Repeatable network/security baselines for the lab</li>
          <li>Small services with observability baked in</li>
          <li>Reducing toil with scripts and playbooks</li>
        </ul>
      </section>
    </div>

    <section id="contact">
      <h2>Contact</h2>
      <p>Have a question or want to connect? Send me a message:</p>
      <form action="https://formspree.io/f/xqarrdda" method="POST" class="contact-form">
        <div>
          <label for="name">Name</label>
          <input type="text" id="name" name="name" autocomplete="name" required>
        </div>
        <div>
          <label for="email">Email</label>
          <input type="email" id="email" name="email" autocomplete="email" required>
        </div>
        <div>
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" required></textarea>
        </div>
        <button class="btn btn-primary" type="submit">Send message</button>
      </form>
    </section>
  </div>

  <div class="about-visual">
    <figure>
      <img src="{{ "/img/hackerdog.webp" | relative_url }}" alt="Dog in a hooded shirt and pixel sunglasses lounging on a couch with a mechanical keyboard and laptops showing green code" width="1195" height="1600" decoding="async">
      <figcaption>The site owner's Hacker dog Dozer</figcaption>
    </figure>
    <figure>
      <img src="{{ "/img/cyberme.webp" | relative_url }}" alt="Stylized illustration of a hooded hacker with a glowing green circuit-pattern face working at a code-filled monitor" width="944" height="1248" loading="lazy" decoding="async">
      <figcaption>The site owner</figcaption>
    </figure>
  </div>
</div>
