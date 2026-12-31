---
title: "Setting up SSH on a Linux Server"
date: 2025-12-24 01:45:00 -0500
tags: [homelab, security, linux]
description: "Set up SSH on a Debian or Ubuntu server the safe way: install OpenSSH, change the port, disable root login, limit users, and lock it down with UFW rules."  # DRAFT by Claude: Jamie to review
learning_paths: [lock-down-a-server]
path_order: 1
---

When getting a new Linux server or VM ready for remote access, setting up SSH (Secure Shell) is one of the first tasks. Here’s a quick guide to get you started securely.

## The first steps

1. **Install OpenSSH Server** (if not already installed):

```bash
# 1. Install OpenSSH Server
sudo apt update
sudo apt install openssh-server
```

### 2. Configure SSH
Edit the SSH configuration file to enhance security:

```bash
# 2. Edit SSH configuration
sudo nano /etc/ssh/sshd_config
```
Make the following changes:
- Change the default port (optional but recommended):
  ```Port 2222
  ```
- Disable root login:
  ```PermitRootLogin no
  ```
- Allow only specific users (optional):
  ```AllowUsers your_username
  ```
- Save and exit the file.
- Restart the SSH service to apply changes:
```bash
sudo systemctl restart sshd
```
## Enable UFW Firewall
To secure your SSH server, it's a good idea to set up a firewall using UFW (Uncomplicated Firewall).

```bash
# 1. Default deny incoming, allow outgoing
sudo ufw default deny incoming
sudo ufw default allow outgoing 
# 2. Allow SSH on the new port
sudo ufw allow 2222/tcp
# 3. Enable it
sudo ufw enable
```
## Check status

```bash
sudo ufw status numbered
```
Quick, easy, and essential for a secure lab environment.

<div class="image-gallery">
  <figure>
    <img src="{{ "/img/sshdiagram.webp" | relative_url }}" alt="Diagram of an SSH brute-force attack: an attacker's login attempts compromise a target network, which then pulls malware from a remote host" width="1425" height="935" loading="lazy" decoding="async" />
    <figcaption>SSH overview</figcaption>
  </figure>
  <figure>
    <img src="{{ "/img/Find-Failed-SSH-Logins.webp" | relative_url }}" alt="Terminal output of grep on /var/log/auth.log showing repeated failed SSH passwords for root and admin from two LAN addresses" width="800" height="415" loading="lazy" decoding="async" />
    <figcaption>Finding failed logins</figcaption>
  </figure>
</div>