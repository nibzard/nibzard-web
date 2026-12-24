---
title: "Claude Code + Zhipu GLM: Parallel CLI Setup Guide"
description: "Install Claude Code CLI with a Zhipu GLM API key and run it beside your Anthropic setup. Steps, env vars, and pitfalls."
tldr: "This setup allows you to use Claude Code CLI with Zhipu's API (api.z.ai) in parallel with your existing Claude Max / Anthropic CLI installation using a separate command called claude-zhipu."
date: 2025-12-23
tags: [CHEATSHEET, Claude, CLI, API]
draft: false
author: "Nikola Balić"
topics: [Multi-API setup, Claude Code configuration, parallel CLI installations, API provider switching]
entities: [Claude Code, Zhipu AI, GLM-4.7, Anthropic, Node.js, npm]
answers_questions:
  - How do you run multiple Claude Code instances with different API providers?
  - What's the complete setup for using Zhipu's API with Claude tools?
  - How can you maintain parallel AI coding environments without conflicts?
---

> **Newer setup guide:** see [Claude Code with GLM-5.3: The Setup That Works](/claude-glm), tested on September 9, 2026 with Claude Code 2.1.266. The instructions below describe my December 2025 GLM-4.7 setup; model names, compatibility, and plan terms may have changed.

---

This setup lets you use Claude Code CLI with Zhipu's API (`api.z.ai`) in parallel with your existing Claude Max / Anthropic CLI installation.
The new command is called `claude-zhipu` and it won't interfere with your normal `claude`.

At the time of writing in December 2025, Zhipu AI had just launched [GLM-4.7](https://z.ai/blog/glm-4.7) with support for Claude's API format.

The 50% first-purchase discount mentioned in this article was a December 2025 promotion. Check [Z.ai's subscription page](https://z.ai/subscribe?ic=61HSE9HVY6) (affiliate link) for current prices and offers; don't assume that discount still applies.

![Zhipu AI GLM-4.7 Architecture](https://z-cdn-media.chatglm.cn/prompts-rich-media-resources/4.7-blog/20251223-004432.png)

---

## Installation steps

### 1. Prerequisites
- Node.js v18+ and npm installed:
  ```bash
  node -v && npm -v
  ```

If missing, install via [nvm](https://github.com/nvm-sh/nvm) or your system package manager.

* Ensure `~/bin` exists and is in your `$PATH`:

  ```bash
  mkdir -p ~/bin
  echo $PATH | tr ':' '\n' | grep -x "$HOME/bin" || echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc
  ```

### 2. Create a local install folder

```bash
mkdir -p ~/claude-zhipu
cd ~/claude-zhipu
npm init -y
npm install @anthropic-ai/claude-code
```

### 3. Create a separate config folder

```bash
mkdir -p ~/.claude-zhipu
```

Optional: pre-seed `settings.json` (not required if using env vars in wrapper):

```bash
cat > ~/.claude-zhipu/settings.json <<'JSON'
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "YOUR_ZHIPU_API_KEY",
    "ANTHROPIC_BASE_URL": "https://api.z.ai/api/anthropic",
    "API_TIMEOUT_MS": 3000000
  }
}
JSON
chmod 600 ~/.claude-zhipu/settings.json
```

### 4. Create a wrapper script

```bash
cat > ~/bin/claude-zhipu <<'BASH'
#!/usr/bin/env bash
# Wrapper for Claude Code CLI using Zhipu API

CLAUDE_BIN="$HOME/claude-zhipu/node_modules/.bin/claude"

# Inject API credentials
export ANTHROPIC_AUTH_TOKEN="YOUR_ZHIPU_API_KEY"
export ANTHROPIC_BASE_URL="https://api.z.ai/api/anthropic"
export ANTHROPIC_MODEL="GLM-4.7"
export API_TIMEOUT_MS=3000000

# Keep a separate config dir (optional)
export CLAUDE_CONFIG_DIR="$HOME/.claude-zhipu"

exec "$CLAUDE_BIN" "$@"
BASH

chmod +x ~/bin/claude-zhipu
```

This wrapper only injects credentials. For a wrapper that also owns state, validation, and recovery, read [Bash owns the loop](/wrappers).

---

## Usage

Run the Zhipu-connected CLI with:

```bash
claude-zhipu --version
claude-zhipu chat
```

Your original Anthropic/Max subscription CLI is still available as:

```bash
claude
```

So you now have two parallel Claude CLIs:

* `claude` → uses your existing Anthropic account / subscription
* `claude-zhipu` → uses Zhipu API with your custom key

### My experience with the Max plan

I treated myself to the Max yearly plan for Christmas 2025 during that promotion. After 24 hours with three parallel agents running, I'd used about 40% of the 5-hour quota window—plenty for my workflow.

The speed is the real difference: GLM-4.7 does 55+ tokens/second. The Max Plan gets you ~2,400 prompts every 5 hours, or about 3× the Claude Max (20x) allowance.

---

## What's new in GLM-4.7

GLM-4.7 introduces interleaved thinking, a reasoning pattern that interleaves thoughts with actions and responses. Instead of generating all thinking at once, the model can now reason iteratively and refine its approach in real time as it interacts with tools.

### Interleaved thinking

The key improvement is the ability to interleave reasoning with tool calls and responses across multiple turns:

![Interleaved Thinking Pattern](https://z-cdn-media.chatglm.cn/prompts-rich-media-resources/4.7-blog/upload_058e166eb117f1c394d0505429b6248c.png)

**How it works:**

1. **Turn 1** — The model processes your query and generates initial reasoning, then makes a tool call
2. **Tool Result** — The tool returns data, which feeds back into the model's next reasoning step
3. **Step 2+** — Based on tool results, the model refines its reasoning and may make additional tool calls
4. **Answer** — After iterative reasoning, the model generates a response

This pattern continues across multiple turns, with each turn building on the full context of previous reasoning, tool calls, and responses.

**Why it matters:**

- More accurate results from iterative refinement
- Better tool use with context-aware decision making
- Multi-turn conversations maintain full reasoning history
- Smoother experience with natural back-and-forth

See the [official GLM-4.7 announcement](https://z.ai/blog/glm-4.7) for full technical details.

---

## Updating

To update the Zhipu CLI:

```bash
cd ~/claude-zhipu
npm update @anthropic-ai/claude-code
```

---

## Uninstall

Remove everything with:

```bash
rm -rf ~/claude-zhipu
rm -f ~/bin/claude-zhipu
rm -rf ~/.claude-zhipu
```

---

## Security

* Keep your API key secret. The wrapper file contains it in plain text.
* Restrict permissions if needed:

  ```bash
  chmod 700 ~/bin/claude-zhipu
  ```

For better security, consider using [`pass`](https://www.passwordstore.org/) to store your API key instead of hardcoding it.

---

## Additional resources

- [Official Zhipu Claude Development Guide](https://docs.z.ai/scenario-example/develop-tools/claude) - Complete documentation for developing with Claude-compatible APIs
- [GLM-4.7 Model Announcement](https://z.ai/blog/glm-4.7) - Technical details about the model used in this December 2025 setup
- [Get GLM Coding Plan](https://z.ai/subscribe?ic=61HSE9HVY6) — *Affiliate link; check the current offer at checkout.*
- [Mastering Claude Code](/claude-code) - Setup, context, and workflow tips from Boris Cherny's talk
- [Claude Code with multiple accounts on one machine](/claude-dual-provider) - Shell wrappers for two entry points, without swapping config
- [AI coding agent pricing](/agent-pricing) - Where the credits go, and fair pricing models
- [Run Qwen4-35B locally](/qwen4-pi) - A local Qwen4 agent on a 48 GB Mac
