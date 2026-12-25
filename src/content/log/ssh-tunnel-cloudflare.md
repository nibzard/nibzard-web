---
title: "Claude Code on Your Phone: Remote Control or Your Own VM"
description: "Use Claude Code from your phone with Remote Control, a cloud session, or SSH to your own VM through Cloudflare Tunnel."
tldr: "Most people need the Claude app and Remote Control: run claude remote-control on your computer and open the session on your phone. If you want a full terminal on your own VM, use SSH through Cloudflare Tunnel, with tmux and no open ports."
date: 2025-07-16
updated: 2026-12-25
tags: [HUMAN, CHEATSHEET, AI, Claude, Mobile, VM, Cloudflare]
draft: false
author: "Nikola Balić"
topics: [Claude Code on mobile, Remote Control, Homelab setup, Cloudflare Tunnel, SSH access, remote development, mobile coding, Claude Code deployment]
entities: [Oracle Cloud, Cloudflare Zero Trust, Proxmox, Ubuntu, Termux, Debian proot, Claude app, tmux]
answers_questions:
  - How do you use Claude Code from your phone?
  - When do you need your own VM instead of Remote Control?
  - How do you securely access a homelab VM from mobile devices?
  - What's the complete setup for Claude Code in a remote VM?
  - How can you code with AI from your phone using Cloudflare tunnels?
---

You can use Claude Code from your phone in three ways. This guide started in July 2025 as an SSH setup for my homelab. Now the Claude app does most of the work, so start there.

| Method | Where the code runs | Choose it when |
|---|---|---|
| [Remote Control](https://code.claude.com/docs/en/remote-control) | Your own computer or VM | You want your local files, tools, and MCP servers |
| [Cloud session](https://code.claude.com/docs/en/claude-code-on-the-web) | Cloud infrastructure, run by Anthropic by default | The repository is on GitHub and your computer is off |
| SSH through Cloudflare Tunnel | Your own VM | You want a real terminal, use an API key, or use another model provider |

## The short way: Remote Control

You need a Pro, Max, Ultra, Team, or Enterprise plan. API keys do not work here. On Team and Enterprise, an Owner must enable it first.

1. Install the Claude app on [iOS](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684) or [Android](https://play.google.com/store/apps/details?id=com.anthropic.claude). Sign in with the account that you use for Claude Code.
2. In your project folder, run:

   ```bash
   claude remote-control
   ```

3. Press the spacebar to show a QR code, and scan it with your phone. You can also open the **Code** tab in the app and pick the session.

If a session is already open, type `/remote-control` in it. Your machine makes outbound HTTPS requests only, so you open no ports. Note that the transcript is stored on Anthropic servers while you are connected.

The process must keep running. On a remote machine, start it in `tmux`, so that it survives when SSH disconnects:

```bash
tmux new -s claude
claude remote-control
```

This also works on a homelab VM or a Proxmox container. If all you want is Claude Code on your VM with your phone as the screen, you can stop here.

## The full terminal: your own VM and Cloudflare Tunnel

The rest of this guide sets up SSH to a VM through Cloudflare Tunnel. You get the whole shell on your phone, not only the Claude session. It is more work, and it is still the way to go if you use an API key or [another provider](/claude-dual-provider), because Remote Control supports neither.

The short version: we create a tunnel to your VM with Cloudflare, then install Claude Code inside it. No VPN and no port forwarding, which also means fewer security headaches.

**Prerequisites**

- Running Proxmox homelab with Ubuntu VM.
- Domain onboarded to Cloudflare (full or partial setup).
- Cloudflare Zero Trust account (free tier works for small personal use).
- Ability to install and run `cloudflared` on the Ubuntu VM (or another always‑on host that can reach the VM over your LAN).
- (Recommended) Identity provider configured in Cloudflare Access (or use One‑Time PIN if you prefer).

---
## Part 1: Create and configure the Cloudflare Tunnel

These steps are performed in your Cloudflare dashboard and on a dedicated machine/LXC that will run the tunnel connector.

1.  **Create a New Tunnel:**
    *   Log in to the Cloudflare Zero Trust dashboard.
    *   Navigate to **Networks** -> **Tunnels**.
    *   Click **Create a tunnel**.
    *   Choose **Cloudflared** as the connector type and click **Next**.
    *   Give your tunnel a name (e.g., `homelab-services`) and click **Save tunnel**.

2.  **Install the Tunnel Connector:**
    *   You will now see commands to install and run the connector. Choose the tab for your OS (e.g., Debian).
    *   On your dedicated connector machine (e.g., a Proxmox LXC), copy and run the provided command. It will look like this:
        ```bash
        sudo cloudflared service install <YOUR_TUNNEL_TOKEN>
        ```
    *   This command downloads, installs, and starts `cloudflared` as a system service.
    *   Once you see active connectors on the dashboard page, click **Next**.

3.  **Route Traffic to your Ubuntu VM:**
    *   Now, you will configure a "Public Hostname" to direct traffic.
    *   Fill out the form:
        *   **Subdomain:** `ubuntu`
        *   **Domain:** `your-domain.com`
        *   **Type:** `SSH`
        *   **URL:** `192.168.x.x:22` (Use the actual internal IP of your Ubuntu VM)
    *   Click **Save tunnel**.

4.  **Secure the Hostname with Cloudflare Access:**
    *   In the Zero Trust dashboard, navigate to **Access** -> **Applications**.
    *   Click **Add an application** and choose **Self-hosted**.
    *   Fill out the application details:
        *   **Application name:** `Ubuntu VM SSH` (or any name you prefer)
        *   **Subdomain:** `ubuntu`
        *   **Domain:** `your-domain.com`
    *   On the next screen, add a policy to define who can connect:
        *   **Policy name:** `Allow Admins`
        *   **Action:** `Allow`
        *   Under **Configure rules**, create an `Include` rule (e.g., Selector: `Emails`, Value: `your-email@example.com`).
    *   Click **Save policy**, then **Add application**.

---

## Part 2: Connecting from a desktop (macOS / Linux)

1.  **Install the Cloudflare Helper:**
    *   **macOS:** `brew install cloudflared`
    *   **Debian/Ubuntu:** Follow the [official guide](https://pkg.cloudflare.com/) to add the repository, then `sudo apt install cloudflared`.

2.  **Log in to Cloudflare Access (One-Time):**
    *   In your terminal, run:
        ```bash
        cloudflared access login https://ubuntu.your-domain.com
        ```
    *   A browser window will open. Complete the login/OTP process.

3.  **Configure Your SSH Client:**
    *   Edit your local SSH config file (`~/.ssh/config`):
        ```
        Host ubuntu.your-domain.com
          User <your-vm-username>
          ProxyCommand cloudflared access ssh --hostname %h
        ```
    *   Replace `<your-vm-username>` with the actual user on the Ubuntu VM (e.g., `root`, `nikola`).

4.  **Connect:**
    *   You can now connect with a simple command:
        ```bash
        ssh ubuntu.your-domain.com
        ```

I use Ghostty and had a small hiccup, so I had to run this line for compatibility:
```bash
 infocmp -x xterm-ghostty | ssh ubuntu.your-domain.com -- tic -x -
```

---

## Part 3: Connecting from an Android phone

The best method is using **Termux** with a **Debian proot** environment. My primary device is Iphone but sadly after some battle with iSH and cloudflared I gave up and charged my backup Samsung.

On an iPhone, use the Claude app and [Remote Control](#the-short-way-remote-control) instead.

1.  **Install Termux** from F-Droid or Google Play.
2.  **Install Debian Environment:** In Termux, run:
    ```sh
    pkg update && pkg install proot-distro
    proot-distro install debian
    ```
3.  **Log in to Debian:**
    ```sh
    proot-distro login debian
    ```
4.  **Install Tools (inside Debian):** You are now in a Debian shell. Run:
    ```sh
    apt update
    apt install -y curl openssh-client ca-certificates
    ```
5.  **Install Cloudflared (inside Debian):**
    ```sh
    curl -Lo /usr/local/bin/cloudflared https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-arm64
    chmod +x /usr/local/bin/cloudflared
    ```
6.  **Authenticate (inside Debian):**
    ```sh
    cloudflared access login https://ubuntu.your-domain.com
    ```
7.  **Configure SSH Client (inside Debian):** Create the config file `~/.ssh/config`:
    ```
    Host ubuntu.your-domain.com
      User <your-vm-username>
      ProxyCommand /usr/local/bin/cloudflared access tcp --hostname %h --destination 192.168.x.x:22
    ```
    *   *Note: Replace `192.168.x.x` with your VM's actual internal IP.*

8.  **Connect:**
    ```sh
    ssh ubuntu.your-domain.com
    ```

---

## Part 4: Post-connection setup (installing Claude Code)

After you have successfully connected to your Ubuntu VM via SSH, follow these steps *inside the VM* to install `claude-code`.

1.  **Check the VM:** Claude Code needs Ubuntu 20.04 or later, or Debian 10 or later, and [at least 4 GB of RAM](https://code.claude.com/docs/en/setup).

2.  **Install Claude Code:** The native installer does not need Node.js.
    ```bash
    sudo apt update && sudo apt install -y curl tmux
    curl -fsSL https://claude.ai/install.sh | bash
    ```

3.  **Start a session that survives a dropped connection:** Phones lose the network all the time, so run Claude Code inside `tmux`.
    ```bash
    cd /path/to/your-awesome-project
    tmux new -s claude
    claude
    ```
    When the connection drops, connect again and run `tmux attach -t claude`.

4.  **Log in:** Claude Code prints a link on the first run. Open it in the browser of your phone and approve the login.

You are now ready to code with Claude directly in your VM's terminal connecting from your phone or whatever.

## Related on this site

- [Mastering Claude Code](/claude-code): the cheat sheet for the commands and keys that you use in the session.
- [Claude Code with multiple accounts](/claude-dual-provider): a work account and a personal account on the same VM.
