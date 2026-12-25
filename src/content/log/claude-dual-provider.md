---
title: "Claude Code with Multiple Accounts on One Machine"
description: "Run two Claude Code accounts side by side with CLAUDE_CONFIG_DIR, or switch between Claude and z.ai with wrappers."
tldr: "For two Claude logins, give each account its own CLAUDE_CONFIG_DIR and a shell alias. For Claude plus z.ai, keep one neutral config and use two wrapper scripts. Neither way needs a second install."
date: 2026-03-10
updated: 2026-12-25
tags: [CHEATSHEET, Claude, CLI, z.ai, dotfiles, featured]
draft: false
author: "Nikola Balić"
topics: [Claude Code multiple accounts, Claude Code configuration, provider switching, shell wrappers, secret management, dotfiles]
entities: [Claude Code, Anthropic, z.ai, Zhipu AI, pass, GLM-5.3]
answers_questions:
  - How do you use multiple Claude Code accounts on one machine?
  - How do you switch accounts in Claude Code without logging out?
  - How do you switch Claude Code between your normal account and z.ai without editing config files?
  - How do you keep z.ai tokens out of `~/.claude/settings.json`?
  - How do you make a portable Claude setup inside dotfiles?
---

You can run multiple Claude Code accounts on one machine with one install. The right method depends on what the second account is:

| You want | Use | Jump to |
|---|---|---|
| Two Claude logins, such as work and personal | One `CLAUDE_CONFIG_DIR` for each account | [Two Claude accounts](#two-claude-accounts-one-config-folder-each) |
| Your Claude login plus another provider, such as z.ai | One config and two wrapper scripts | [Claude plus z.ai](#claude-plus-zai-one-config-two-commands) |
| A different login now and then | `/login` in a session | [Switch the account](#switch-the-account-without-a-second-folder) |

## Two Claude accounts: one config folder each

Claude Code keeps its settings, its session history, and its login in one folder. The default is `~/.claude`. Point `CLAUDE_CONFIG_DIR` at a different folder, and you get a separate account. This is the method in the [official docs](https://code.claude.com/docs/en/authentication#log-in-with-multiple-accounts).

Add an alias to `~/.zshrc` or `~/.bashrc`:

```bash
alias claude-work='CLAUDE_CONFIG_DIR=~/.claude-work claude'
```

Open a new terminal and start it:

```bash
claude-work
```

The first run asks you to log in and set up the new folder. After that, `claude` is your personal account and `claude-work` is your work account. Both can run at the same time in different terminals.

Check which account each command uses:

```bash
claude auth status --text
claude-work auth status --text
```

Leave out `--text` to get JSON. Its `configDirectory` field shows the folder in use. On Claude Code 2.1.355, a new folder reports `Not logged in` while the default account stays logged in.

Four things to know before you rely on it:

- **Nothing is shared.** Settings, plugins, and your user-level `CLAUDE.md` belong to one folder. Set up the second folder the way you like it.
- **Credentials stay apart.** On Linux, each folder has its own `.credentials.json`. On macOS, each folder has its own Keychain entry.
- **Console logins are an exception.** Two Claude Console logins without an API key are stored outside the folder, so separate folders do not keep them apart.
- **Environment variables win.** An exported `ANTHROPIC_API_KEY` can override the login that you expect. Run `/status` in a session to see the account.

## Switch the account without a second folder

If you change accounts once a month, a second folder is too much. Run `/login` in a session, or use the shell:

```bash
claude auth logout
claude auth login --email you@company.com
```

This replaces the saved login, so only one account is active at a time.

## Claude plus z.ai: one config, two commands

The rest of this guide covers a different case: your normal Claude login next to an alternative API provider like z.ai. Here you do not need a second folder.

> The wrappers were first tested with **Claude Code 2.1.72**. The model names match my [GLM-5.3 setup](/claude-glm), tested with 2.1.266.

You need one Claude install, one neutral global config, and two explicit commands:

- `claude-team` for your normal first-party Claude login
- `claude-zai` for the z.ai gateway using a token sourced outside Claude settings

The names are arbitrary. You could call them `claude-default` and `claude-zai` if you prefer. The pattern is to use one Claude install and one global Claude config, and select the provider with wrapper scripts instead of swapping config files or maintaining a second install.

If you want to try z.ai itself, here is the same referral link I used before: [Get GLM Coding Plan](https://z.ai/subscribe?ic=61HSE9HVY6).

Most of the confusion around this topic comes from the fact that Claude Code has two different layers of state. Your saved first-party login lives separately from `settings.json`, but global `env` overrides still affect every session.

That sounds harmless until you realise it means you can be correctly logged into your normal Claude account and still accidentally route every request through z.ai if you set gateway variables globally.

## The mistake to avoid

If you put this in `~/.claude/settings.json`:

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "...",
    "ANTHROPIC_BASE_URL": "https://api.z.ai/api/anthropic"
  }
}
```

then every Claude session goes through that gateway, and z.ai becomes the default for every Claude Code session on that machine.

The clean fix is:

- keep `~/.claude/settings.json` provider-neutral
- source the z.ai token outside Claude settings
- use `claude-team` when you want the normal Claude path
- use `claude-zai` when you want the z.ai path

## What to build instead

This is the target end state:

- `~/.claude/settings.json` is provider-neutral
- z.ai token is sourced outside Claude settings
- `claude-team` and `claude-zai` live in `~/bin`
- no repo-local Claude config is required
- no `~/claude-zhipu` install is required
- no legacy `claude-zhipu` wrapper is required

If you keep shell tools in dotfiles, the wrappers can live there and be symlinked into `~/bin`.

Example:

- `~/dev/dotfiles/claude/.claude/settings.json`
- `~/dev/dotfiles/bin/bin/claude-team`
- `~/dev/dotfiles/bin/bin/claude-zai`

Before changing anything, make sure Claude Code is installed and reachable as `claude`, and that `~/bin` is on your `PATH`.

```bash
claude --version
echo $PATH | tr ':' '\n' | grep -x "$HOME/bin"
```

## Where the z.ai token should live

Do not put the token in `~/.claude/settings.json`.

You have a few reasonable options:

- `pass`, if you already use password-store
- a local secret file such as `~/.config/claude/zai-token`
- an environment variable such as `CLAUDE_ZAI_TOKEN`

`pass` is the most security-conscious option in this guide, but it is not required.

If you want to use `pass`, this guide uses:

```bash
pass show api/zhipu
```

If you do not have one yet:

```bash
pass insert api/zhipu
```

Claude settings should stay clean, and the z.ai credential should only be injected when you intentionally choose the z.ai path.

## Keep global Claude settings boring

Your global Claude settings should keep only normal defaults such as status line, plugins, model preference, and harmless flags.

Example:

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  },
  "model": "opus",
  "statusLine": {
    "type": "command",
    "command": "input=$(cat); current_dir=$(echo \"$input\" | jq -r '.workspace.current_dir // .cwd'); model=$(echo \"$input\" | jq -r '.model.display_name'); dir_name=$(basename \"$current_dir\"); printf \"%s %s\" \"$dir_name\" \"$model\""
  }
}
```

Once global settings are neutral, the rest of the setup becomes straightforward. You create one wrapper that clears provider-specific overrides and one wrapper that opts into the z.ai gateway.

## The normal path: `claude-team`

This wrapper clears provider-specific env vars and launches the normal Claude binary.

```bash
#!/usr/bin/env bash
set -euo pipefail

unset ANTHROPIC_API_KEY
unset ANTHROPIC_AUTH_TOKEN
unset ANTHROPIC_BASE_URL
unset ANTHROPIC_DEFAULT_HAIKU_MODEL
unset ANTHROPIC_DEFAULT_SONNET_MODEL
unset ANTHROPIC_DEFAULT_OPUS_MODEL
unset ANTHROPIC_MODEL
unset API_TIMEOUT_MS
unset CLAUDE_CONFIG_DIR   # always the default account in ~/.claude

exec claude "$@"
```

Save it as `~/bin/claude-team`, then make it executable:

```bash
chmod +x ~/bin/claude-team
```

The entire purpose of this wrapper is to make sure an old API key, gateway URL, or model mapping does not bleed into the first-party Claude path.

## The z.ai path: `claude-zai`

This wrapper resolves the token from an env var, a local token file, or `pass`, then points Claude at the z.ai gateway and sets the model mapping env vars.

```bash
#!/usr/bin/env bash
set -euo pipefail

PASS_ENTRY="${CLAUDE_ZAI_PASS_ENTRY:-api/zhipu}"
TOKEN_FILE="${CLAUDE_ZAI_TOKEN_FILE:-$HOME/.config/claude/zai-token}"

if [[ -n "${CLAUDE_ZAI_TOKEN:-}" ]]; then
    ZAI_TOKEN="$CLAUDE_ZAI_TOKEN"
elif [[ -f "$TOKEN_FILE" ]]; then
    ZAI_TOKEN="$(head -n1 "$TOKEN_FILE")"
elif command -v pass >/dev/null 2>&1; then
    ZAI_TOKEN="$(pass show "$PASS_ENTRY" 2>/dev/null | head -n1 || true)"
else
    ZAI_TOKEN=""
fi

if [[ -z "$ZAI_TOKEN" ]]; then
    echo "Set CLAUDE_ZAI_TOKEN, create $TOKEN_FILE, or store the token in pass at $PASS_ENTRY"
    exit 1
fi

unset ANTHROPIC_API_KEY
unset ANTHROPIC_MODEL
unset CLAUDE_CONFIG_DIR

export ANTHROPIC_AUTH_TOKEN="$ZAI_TOKEN"
export ANTHROPIC_BASE_URL="https://api.z.ai/api/anthropic"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="glm-5.3-flash"
export ANTHROPIC_DEFAULT_SONNET_MODEL="glm-5.3-flash"
export ANTHROPIC_DEFAULT_OPUS_MODEL="glm-5.3"
export API_TIMEOUT_MS="3000000"

exec claude "$@"
```

Save it as `~/bin/claude-zai`, then make it executable:

```bash
chmod +x ~/bin/claude-zai
```

Model names change often. The [z.ai guide](https://docs.z.ai/devpack/tool/claude) lists the current ones, and [my GLM-5.3 post](/claude-glm) covers the model registration and a 400 error that this short wrapper does not handle.

If you want the simplest possible version, you can skip `pass` entirely and create a local token file:

```bash
mkdir -p ~/.config/claude
printf '%s\n' 'YOUR_ZAI_TOKEN' > ~/.config/claude/zai-token
chmod 600 ~/.config/claude/zai-token
```

This wrapper is the only place where provider-specific configuration should live.

## Dotfiles are optional, but convenient

If you maintain shell tools in dotfiles, keep the real files there and symlink them into `~/bin`. If you do not use dotfiles, you can skip this section and keep the wrappers directly in `~/bin`.

Example:

```bash
ln -sfn ../dev/dotfiles/bin/bin/claude-team ~/bin/claude-team
ln -sfn ../dev/dotfiles/bin/bin/claude-zai ~/bin/claude-zai
```

This makes the setup portable across machines and keeps the implementation in one place.

## What daily usage feels like

Normal Claude path:

```bash
claude-team
```

z.ai path:

```bash
claude-zai
```

- `claude-team` means "use the saved first-party Claude login"
- `claude-zai` means "use the z.ai gateway with a token sourced outside Claude settings"

You don't edit files or try to remember which provider is currently configured.

## How to verify it actually works

Check the normal path:

```bash
claude-team auth status --text
```

Check the z.ai path:

```bash
claude-zai auth status --text
```

Expected behavior:

- `claude-team` should not show the z.ai base URL
- `claude-zai` should show `https://api.z.ai/api/anthropic`

## The one confusing part: auth banners

This is easy to misread when testing.

`claude-team` only clears env overrides. It does not magically switch your saved Claude account to the correct Team or Enterprise org.

If your saved first-party login is still an API-side account, the banner may still show `Claude API` even though the z.ai gateway is gone. That usually means the wrapper is correct, but the stored Claude login still needs to be switched.

Check it with:

```bash
claude-team auth status --json
```

If needed, re-login with the correct company account:

```bash
claude auth login --sso --email you@company.com
```

Or launch `claude-team` and run:

```text
/login
```

The wrapper fixes provider overrides, but your stored first-party account state still determines whether Claude sees you as API, Pro, Team, or Enterprise.

## Security

- Do not keep the z.ai token in `~/.claude/settings.json`
- If the token ever lived in a tracked file, rotate it
- Prefer `pass` or a local secret file over hardcoding secrets into wrappers or config

If you want to try z.ai directly, here is the referral link again:

- [Get GLM Coding Plan](https://z.ai/subscribe?ic=61HSE9HVY6)

One Claude install, one boring global config, two explicit entry points. This is the version I would recommend to anyone who wants one Claude Code setup for their normal Claude account and a second explicit path for z.ai.

## Additional resources

- [Official Zhipu Claude Development Guide](https://docs.z.ai/scenario-example/develop-tools/claude)
- [Claude Code docs: log in with multiple accounts](https://code.claude.com/docs/en/authentication#log-in-with-multiple-accounts)
- [Get GLM Coding Plan](https://z.ai/subscribe?ic=61HSE9HVY6) — *Affiliate link, gives you additional 10% off*
