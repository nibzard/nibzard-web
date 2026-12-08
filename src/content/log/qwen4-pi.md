---
title: "Run Qwen4-35B Locally with Splash and Pi"
description: "Run a capable local Qwen4 agent in Pi at 68 to 93 tok/s on a 48 GB Mac with Splash, DFlash2, and 56 ms skill filtering."
tldr: "On an Apple M5 Pro with 48 GB RAM, Splash serves MLX 4-bit Qwen4-35B-A3B and DFlash2 at 68 to 93 tok/s in ~23 GiB. Pi 1.8.0 and pi-context-decisions share that server for 56 ms System-1 skill filtering via /v1/systemone, and zsh wrappers switch to OpenAI gpt-6-luna when Splash is stopped."
date: 2026-12-08
tags: [SLOP, AI, LLM, AGENTS, LOCAL, CHEATSHEET]
draft: false
author: "Nikola Balić"
topics: [Local LLMs, Apple Silicon inference, Splash, Pi coding agent, System-1 classifiers]
entities: [Qwen4-35B-A3B, Splash, RadixArk DFlash2, Pi coding agent, Apple M5 Pro, OpenAI gpt-6-luna]
answers_questions:
  - How do you run Qwen4-35B-A3B locally on a 48 GB MacBook Pro?
  - How do you use Splash's /v1/systemone endpoint as a Pi decision model?
  - How do you switch Pi between local Qwen4 and cloud models without breaking skill filtering?
---

> An AI agent drafted most of this post from my live setup session. I am keeping it as a personal bookmark so I can replicate this stack on a fresh Mac later. Give this URL to your coding agent (Claude Code, Pi, OpenCode, or Codex) and ask it to set everything up for you.

A capable local coding model now runs inside the Pi agent on a laptop at 68 to 93 tokens per second. A 48 GB MacBook Pro with an Apple M5 Pro is expensive hardware, yet the result is fast and reliable enough for daily coding work.

I first ran this stack in [the loop-adapter benchmark](/twice). One Splash process on port `8123` serves `mlx-community/Qwen4-35B-A3B-4bit` paired with `RadixArk/Qwen4-35B-A3B-Dflash2` in about 23 GiB of RAM. Pi uses that server for coding turns and for 56 ms System-1 skill filtering through `/v1/systemone`. When Splash is stopped, a shell wrapper switches Pi's skill filter to OpenAI `gpt-6-luna` so cloud sessions keep working.

```mermaid
flowchart LR
  pis["pis (local Pi)"] -->|"chat completions"| splash["Splash :8123 (Qwen4 4-bit + DFlash2)"]
  pis -->|"POST /v1/systemone (jev-latest alias)"| splash
  pi["pi (cloud Pi)"] -->|"chat completions"| zai["zai/glm-5.4"]
  pi -->|"POST /v1/decisions"| luna["OpenAI gpt-6-luna"]
```

## Why Splash beats a GGUF runner on 307 GB/s

The M5 Pro has 307 GB/s of memory bandwidth and a 16-core GPU. Bandwidth limits single-user decode speed, so the weight format decides how fast tokens arrive.

I benchmarked the same machine with [ds4](https://github.com/antirez/ds4) (`Qwen4-35B-A3B-Q4_K-Routed-BF16.gguf`, 61 GiB on disk) and Splash 1.7.8 (`mlx-community/Qwen4-35B-A3B-4bit` plus `RadixArk/Qwen4-35B-A3B-Dflash2`, ~33 GiB on disk). The `ds4` build keeps attention, shared experts, `lm_head`, and the 38.15 GiB n-gram table in BF16, so each generated token reads about 5.54 GB. Splash quantizes those projections to 4-bit affine MLX (leaving routers and the vision tower in BF16) and pairs the model with DFlash2 block-diffusion drafting.

| Benchmark | ds4 (`Q4_K-Routed-BF16`) | Splash (`MLX 4-bit + DFlash2`) |
|---|---|---|
| Short prompt (44 tokens, B-tree) | 101.7 tok/s prefill, 28.0 tok/s decode (`--mtp`) | 421.8 tok/s prefill, 68.3 tok/s decode |
| Long prose prompt (~8K tokens) | 355.6 tok/s prefill, 27.0 tok/s decode | 1,224.4 tok/s prefill, 40.1 tok/s decode |
| Coding prompt (Python LRU cache) | Not tested | 387.9 tok/s prefill, 93.3 tok/s decode |

Draft acceptance drives the Splash speedup. Nineteenth-century Italian prose accepted 11% of DFlash2 drafts (40.1 tok/s), whereas the Python LRU cache prompt accepted 51% (93.3 tok/s). Even in the worst prose case, Splash runs 1.5x faster on decode and 3.4x faster on prefill than `ds4`.

## Install Splash and serve Qwen4

Install the CLI with Homebrew. If you plan to load runtime PEFT LoRA adapters via PR `#786`, build from a source checkout instead.

```bash
brew install incoai/tap/splash
```

Start the server on port `8123` with the M5 Pro memory settings:

```bash
splash serve \
  --model mlx-community/Qwen4-35B-A3B-4bit \
  --served-model-name jev-latest \
  --max-context 256K \
  --max-memory 30G \
  --ple-memory 2G \
  --kv-format int8 \
  --activations auto \
  --max-concurrent-requests 2 \
  --persistent-cache \
  --thinking-token-budget 16384 \
  --port 8123
```

The first start downloads `mlx-community/Qwen4-35B-A3B-4bit` (32.18 GB) and `RadixArk/Qwen4-35B-A3B-Dflash2` (0.79 GB). Each option handles a specific bottleneck on a 48 GB Mac:

- `--ple-memory 2G` keeps hot rows of the 11 GiB PLE n-gram table in RAM and streams the rest from the SSD.
- `--kv-format int8` and `--max-concurrent-requests 2` fit a 256K context window beside the resident weights inside `--max-memory 30G`.
- `--persistent-cache` saves prefix KV blocks and states under `~/Library/Caches/Splash/prefix-cache` across restarts.
- `--served-model-name jev-latest` lets Splash answer Pi's System-1 classifier calls while keeping `mlx-community/Qwen4-35B-A3B-4bit` as the primary model ID.
- `--activations auto` runs INT8 prefill chunks on M5 GPUs for faster time to first token. Switch to `--activations bf16` if you see subtle tool-call errors.

## Connect Pi and run System-1 skill filtering in zero extra RAM

Update Pi to version `1.1.0` or newer (I tested `1.8.0`) and install `pi-context-decisions` (`6.0.1`).

```bash
npm install -g @earendil-works/pi-coding-agent@latest
pi install npm:pi-context-decisions
```

Open `~/.pi/agent/settings.json` and place `"npm:pi-context-decisions"` first in the `packages` array. Pi runs extension hooks in list order, so putting it first lets it filter skills before other extensions inspect the prompt.

```json
{
  "lastChangelogVersion": "1.8.0",
  "defaultProvider": "zai",
  "defaultModel": "glm-5.4",
  "packages": [
    "npm:pi-context-decisions",
    "https://github.com/davebcn87/pi-autoresearch"
  ]
}
```

Next, wire Pi's classifier API to Splash without loading a second model. Defining a brand-new custom provider in `~/.pi/agent/models.json` creates `chat` models, which causes `pi-context-decisions` to fail with `Selected Pi classifier is not registered`.

Override Pi's built-in `typesafe` provider in `~/.pi/agent/models.json` without a `models` array instead. That keeps Pi's native `typesafe/jev-latest` classifier registration intact and redirects `POST /v1/systemone` to your local server. Run `splash pi --port 8123` once first so Splash writes the `splash-8123` chat block. Then add the `typesafe` block beside it:

```json
{
  "providers": {
    "splash-8123": {
      "baseUrl": "http://127.0.0.1:8123/v1",
      "api": "openai-completions",
      "apiKey": "local",
      "models": [
        {
          "id": "mlx-community/Qwen4-35B-A3B-4bit",
          "reasoning": true,
          "thinkingLevelMap": {
            "off": "none"
          },
          "input": ["text", "image"],
          "contextWindow": 262144,
          "maxTokens": 32768,
          "compat": {
            "supportsMidConvoSystemMessages": true
          }
        }
      ]
    },
    "typesafe": {
      "baseUrl": "http://127.0.0.1:8123/v1",
      "apiKey": "local"
    }
  }
}
```

Now configure `~/.pi/agent/pi-context-decisions/settings.json` with `chmod 600` permissions (`pi-context-decisions` rejects symlinks):

```json
{
  "backend": {
    "backend": "pi",
    "provider": "typesafe",
    "id": "jev-latest"
  },
  "decisionTimeoutMs": 45000,
  "decisionMaxDescriptionChars": 160,
  "decisionConcurrency": 1
}
```

Those three limits fix a real bottleneck when you have many installed skills. With 70 skills at the default 400-character description limit, two parallel shards timed out at 15,007 ms. Trimming descriptions to 160 characters shrinks the shard prompt. Setting `decisionConcurrency` to `1` stops shards from competing on the GPU, and a 45,000 ms timeout prevents false fail-closed drops. A single `/decisions test` call finishes in 56 ms with 0 generated tokens.

## Switch cleanly between local pis and cloud pi

Because `pi-context-decisions` is installed globally, it runs during cloud `pi` sessions too. If you run `pi` against a cloud model (`zai/glm-5.4`) while Splash is stopped, the local classifier call fails closed and hides all skills.

Put a small helper in `~/.zsh_aliases` that writes `~/.pi/agent/pi-context-decisions/settings.json` atomically before launching either command. Here is the relevant block from my dotfiles:

```zsh
_splash_bin () {
  if [[ -x "$HOME/dev/Splash/splash" ]]; then
    print -r -- "$HOME/dev/Splash/splash"
  else
    print -r -- splash
  fi
}

qwen4 () {
  "$(_splash_bin)" serve \
    --model mlx-community/Qwen4-35B-A3B-4bit \
    --served-model-name jev-latest \
    --max-context 256K \
    --max-memory 30G \
    --ple-memory 2G \
    --kv-format int8 \
    --activations auto \
    --max-concurrent-requests 2 \
    --persistent-cache \
    --thinking-token-budget 16384 \
    --port 8123 \
    "$@"
}

_pi_set_decisions () {
  local mode="$1"
  python3 - "$mode" <<'PY'
import json, os, sys, tempfile
from pathlib import Path

mode = sys.argv[1]
agent_dir = Path(os.environ.get("PI_CODING_AGENT_DIR") or (Path.home() / ".pi/agent")).expanduser()
path = agent_dir / "pi-context-decisions" / "settings.json"
path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
try:
    data = json.loads(path.read_text()) if path.exists() else {}
    if not isinstance(data, dict):
        data = {}
except Exception:
    data = {}

if mode == "local":
    data["backend"] = {"backend": "pi", "provider": "typesafe", "id": "jev-latest"}
    data["decisionTimeoutMs"] = 45000
    data["decisionMaxDescriptionChars"] = 160
    data["decisionConcurrency"] = 1
elif mode == "openai":
    data["backend"] = {"backend": "openai", "model": "gpt-6-luna"}
    data.pop("decisionTimeoutMs", None)
    data.pop("decisionMaxDescriptionChars", None)
    data.pop("decisionConcurrency", None)

fd, tmp = tempfile.mkstemp(dir=path.parent, prefix=".settings.", suffix=".tmp")
try:
    os.fchmod(fd, 0o600)
    with os.fdopen(fd, "w") as f:
        json.dump(data, f, indent=2)
        f.write("\n")
    os.replace(tmp, path)
finally:
    if os.path.exists(tmp):
        os.unlink(tmp)
PY
}

pi () {
  case "$1" in
    install|remove|update|list|-h|--help|-v|--version) ;;
    *) _pi_set_decisions openai ;;
  esac
  command pi "$@"
}

pis () { _pi_set_decisions local && "$(_splash_bin)" pi --port 8123 "$@"; }
```

Running `pis` sets the local Splash `typesafe/jev-latest` classifier and attaches Pi to port `8123`. Running `pi` switches the classifier to OpenAI `gpt-6-luna` (using `OPENAI_API_KEY` from your environment) and clears the local throttling keys so cloud shards run in parallel. One limitation remains: `pi-context-decisions` reads `settings.json` once at session start, so running `/reload` in an older terminal tab picks up whichever launcher ran most recently.

## Optional adapters: looped layers and the Pi preview LoRA

If you want to experiment beyond the base weights, Splash supports two adapter paths on Qwen4-35B-A3B.

The first path is a loop adapter, which runs middle layers multiple times per token:

```zsh
alias qwen4-looped='qwen4 --loop-adapter sliderforthewin/Looped-Qwen4-35B-A3B:mlx/default_t2'
```

In [my twelve-run benchmark](/twice), the loop adapter cost 16% to 29% in decode speed and produced mixed pass rates. Keep the base model as your default and try `qwen4-looped` for a second pass on single-page graphics or tricky logic.

The second path is a runtime PEFT LoRA adapter (`--lora`), available in Splash PR `#786` (with fix `c59fb374` for the Metal matrix kernel). On hybrid MoE models like Qwen4, Splash's loader accepts only `self_attn.{q,k,v,o}_proj` weights. Community Qwen4 LoRAs that adapt Gated DeltaNet (`linear_attn.*`) or shared-expert layers fail validation at startup.

The official `harness-hub/Qwen4-35B-A3B-pi-adapted-xhigh-preview` adapter (28.5 MB, `r=32`, `alpha=64`) targets `q_proj`, `k_proj`, `v_proj`, and `o_proj` only, so it loads directly in Splash. I ran a paired A/B test comparing base Qwen4 against the preview LoRA at `xhigh` and `low` reasoning efforts (`seed=42`, `temperature=1.0`, `max_tokens=4096`):

| Task and effort | Base Qwen4-35B-A3B | Preview Pi LoRA |
|---|---|---|
| Judgment check (`/v1/judgments`) | `logits=[26.25, 12.874]` | `logits=[28.792, 15.402]` |
| `pi_tool_turn` (`xhigh`) | 130 tokens, 81.9 tok/s, 34.2% DFlash2, `['bash', 'bash']` | 115 tokens, 86.7 tok/s, 46.0% DFlash2, `['bash', 'bash']` |
| `coding_bugfix` (`low`) | 139 think / 1,814 ans tokens, 92.9 tok/s | 462 think / 1,300 ans tokens, 87.7 tok/s |
| `pi_tool_turn` (`low`) | 63 tokens, `['read', 'read']` | 78 tokens, `['bash', 'bash']` |

The LoRA helped on the `xhigh` tool turn (fewer tokens, 46.0% DFlash2 acceptance, 1.66 s vs 1.92 s). At `low` effort, base Qwen4 won clearly. It used 3.3x fewer reasoning tokens on the code review, and it called `read` before editing while the LoRA jumped to `bash`. That matches the adapter card's warning. Keep base `qwen4` for `low` and `high` sessions. Bind `--lora` to a separate `qwen4-pi-xhigh` function with `--default-reasoning-effort xhigh`.

```zsh
qwen4-lora () {
  if [[ -z "$1" ]]; then
    echo "Usage: qwen4-lora <lora-dir> [extra splash serve args...]" >&2
    return 1
  fi
  local lora_dir="$1"
  shift
  local hub_dir="$HOME/.cache/huggingface/hub/models--mlx-community--Qwen4-35B-A3B-4bit"
  local rev="$(<"$hub_dir/refs/main")"
  "$(_splash_bin)" serve \
    --model mlx-community/Qwen4-35B-A3B-4bit \
    --served-model-name jev-latest \
    --model-dir "$hub_dir/snapshots/$rev" \
    --lora "$lora_dir" \
    --max-context 256K \
    --max-memory 30G \
    --ple-memory 2G \
    --kv-format int8 \
    --activations auto \
    --max-concurrent-requests 2 \
    --persistent-cache \
    --thinking-token-budget 16384 \
    --port 8123 \
    "$@"
}

qwen4-pi-xhigh () {
  local lora_hub="$HOME/.cache/huggingface/hub/models--harness-hub--Qwen4-35B-A3B-pi-adapted-xhigh-preview"
  local lora_rev="$(<"$lora_hub/refs/main")"
  qwen4-lora "$lora_hub/snapshots/$lora_rev" --default-reasoning-effort xhigh "$@"
}
```

## Quick verification checklist

Reload your shell, start Splash in one terminal, and connect Pi in a second terminal:

```bash
source ~/.zsh_aliases
qwen4
```

```bash
source ~/.zsh_aliases
pis
```

Inside `pis`, run `/decisions status` to confirm `Model: Pi typesafe/jev-latest`. Next, run `/decisions test` to verify a sub-100 ms System-1 response. Stop `qwen4` and launch plain `pi` with `OPENAI_API_KEY` exported. Run `/decisions test` again to verify cloud fallback via `gpt-6-luna`.
