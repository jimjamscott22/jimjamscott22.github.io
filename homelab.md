---
layout: default
title: Homelab
seo_title: "Homelab Setup: Pi-hole, Tailscale & Monitoring · Jamie Lab"
permalink: /homelab/
description: "Overview of my homelab: Pi-hole DNS, Tailscale VPN mesh, network infrastructure, monitoring, and self-hosted apps like Vaultwarden, with diagrams and notes."
legacy_styles: false
---

<header class="page-head">
  <h1>Homelab</h1>
  <p class="verse">I forged labs where LEDs cast their glow,<br>My Fort-Knox LAN kept every flow;<br>From Pi-holes to Tailscale’s stream,<br>tinkering at last became a dream!</p>
</header>

<section aria-labelledby="core-title">
  <h2 id="core-title">Core services</h2>
  <div class="rows">
    <article class="row row--project">
      <div class="row-main">
        <div class="row-title"><h3>Dashboards</h3><span class="badge status status-active">active</span></div>
        <p>Centralized network dashboards provide real-time status, traffic insights, and alerts for homelab devices and segments.</p>
        <div class="card-meta"><span class="badge tag">pfsense</span><span class="badge tag">vlans</span><span class="badge tag">ruleset</span></div>
        <div class="card-links"><a class="card-link" href="{{ "/notes/pfsense-rule-tuning/" | relative_url }}">Firewall notes →</a></div>
      </div>
      <img class="row-thumb" src="{{ "/img/services.webp" | relative_url }}" alt="Dashboard listing the self-hosted services running in the homelab" width="1600" height="846" loading="lazy" decoding="async">
    </article>
    <article class="row row--project">
      <div class="row-main">
        <div class="row-title"><h3>Tailscale mesh</h3><span class="badge status status-active">active</span></div>
        <p>Exit node, subnet router, and a few devices on the Tailnet for remote admin and quick access to files on my home network.</p>
        <div class="card-meta"><span class="badge tag">tailscale</span><span class="badge tag">wireguard</span><span class="badge tag">acl</span></div>
        <div class="card-links"><a class="card-link" href="{{ "/notes/tailscale-subnet-routing/" | relative_url }}">ACL plan →</a></div>
      </div>
      <img class="row-thumb" src="{{ "/img/network_topology_var.webp" | relative_url }}" alt="Homelab network diagram: firewall and managed switch linking a Raspberry Pi 4 Docker host, a Synology NAS, and client devices over VLANs and a WireGuard VPN" width="1024" height="1024" loading="lazy" decoding="async">
    </article>
  </div>
</section>

<section class="section" aria-labelledby="mon-title">
  <h2 id="mon-title">Monitoring and services</h2>
  <div class="rows">
    <article class="row row--project">
      <div class="row-main">
        <div class="row-title"><h3>Observability stack</h3><span class="badge status status-building">building</span></div>
        <p>Prometheus + Grafana on a small VM; exporters on switches, APs, and Proxmox nodes.</p>
        <div class="card-meta"><span class="badge tag">prometheus</span><span class="badge tag">grafana</span><span class="badge tag">proxmox</span></div>
        <div class="card-links"><a class="card-link" href="{{ "/notes/prometheus-scrape-configs/" | relative_url }}">Dashboards →</a></div>
      </div>
      <img class="row-thumb" src="{{ "/img/monitoring.webp" | relative_url }}" alt="Neon-lit desk with six monitors showing code, graphs and a security dashboard under a glowing SECURITY sign" width="838" height="1248" loading="lazy" decoding="async">
    </article>
    <article class="row row--project">
      <div class="row-main">
        <div class="row-title"><h3>VaultWarden-Services VM</h3><span class="badge status status-building">building</span></div>
        <p>Primary Docker host for VaultWarden (self-hosted password manager), with Unbound and a lightweight git/CI runner; all managed via IaC.</p>
        <div class="card-meta"><span class="badge tag">docker</span><span class="badge tag">VaultWarden</span><span class="badge tag">dns</span></div>
        <div class="card-links"><a class="card-link" href="{{ "/notes/vaultwarden-compose-template/" | relative_url }}">Compose template →</a></div>
      </div>
      <img class="row-thumb" src="{{ "/img/fortinet.webp" | relative_url }}" alt="Illustration of red attack arrows hitting a Fortinet firewall appliance that guards a rack of servers and an admin console" width="1024" height="768" loading="lazy" decoding="async">
    </article>
  </div>
</section>
