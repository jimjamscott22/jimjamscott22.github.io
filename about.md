---
layout: default
title: About
seo_title: "About Jamie Scott: Homelab & Security Student · Jamie Lab"
permalink: /about/
description: "Learn about Jamie Scott, a cybersecurity enthusiast and homelab operator studying Information Science at SUNY Oswego, building secure self-hosted systems and software."
---

# About Jamie

Curious, technical, and usually building or breaking something in the homelab. I also love dogs and physical fitness. 
I recently graduated with my BA in Information Science at University at SUNY Oswego, in Oswego, NY.

<div class="about-grid">
  <div class="about-copy">
    <p>I like building all different types of software projects, some of which can be displayed on the "Projects" page. I also enjoy practical security, network tinkering, and lightweight automation. This site is the public scratchpad for what is running, what broke, and what might get deployed next.</p>

    <h2>Stack & Tools</h2>
    <ul>
      <li>pfSense, VLANs, WireGuard/Tailscale</li>
      <li>Linux, Docker, k3s, IaC in Ansible/Terraform lite</li>
      <li>Prometheus, Grafana, simple scripts in Python/Bash</li>
    </ul>

    <h2>Focus areas</h2>
    <ul>
      <li>Repeatable network/security baselines for the lab</li>
      <li>Small services with observability baked in</li>
      <li>Reducing toil with scripts and playbooks</li>
    </ul>

    <h2>Contact</h2>
    <p>Have a question or want to connect? Send me a message:</p>

    <form action="https://formspree.io/f/xqarrdda" method="POST" class="contact-form">
      <div class="form-group">
        <label for="name">Name</label>
        <input type="text" id="name" name="name" required>
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" required>
      </div>

      <div class="form-group">
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="5" required></textarea>
      </div>

      <button type="submit">Send Message</button>
    </form>

  </div>

  <div class="about-visual">
    <img src="{{ "/img/hackerdog.webp" | relative_url }}" alt="Dog in a hooded shirt and pixel sunglasses lounging on a couch with a mechanical keyboard and laptops showing green code" width="1195" height="1600" loading="lazy" decoding="async" />
    <p class="about-caption">The site owner's Hacker dog Dozer</p> 
	<img src="{{ "/img/cyberme.webp" | relative_url }}" alt="Stylized illustration of a hooded hacker with a glowing green circuit-pattern face working at a code-filled monitor" width="944" height="1248" loading="lazy" decoding="async" />
    <p class="about-caption">The site owner</p>
  </div>
</div>
