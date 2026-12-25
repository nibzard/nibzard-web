---
title: "From Bash Script to AI-Native Go CLI in One Session"
description: "How one AI session turned a Bash script into a Go CLI for Whisper transcription, and what 12 releases added to it."
tldr: "A single AI session turned `scribe.sh` into `scriby`: a Go CLI with deterministic output, runtime bootstrap, and cross-platform releases."
date: 2026-02-24
updated: 2026-12-25
tags: [AI, GO, CLI, TOOLS]
draft: false
author: "Nikola Balić"
topics: [AI coding workflows, CLI design, Go tooling]
entities: [Scriby, whisper.cpp, GitHub Actions]
answers_questions:
  - Can AI help me turn a script into a real CLI quickly?
  - What does it take to package Whisper behind one binary install?
---

We're living in the era of just-in-time software: tools built and shipped in a single AI coding session.

I had `scribe.sh`. It worked, mostly. But every time someone asked "how do I run this?", I felt that familiar shame. You know the one.

So I opened a fresh AI session and said: let's make this real.

## The shift

AI collapsed the build cost for tooling.

> The old path: keep script forever, maybe rewrite later, maybe never ship.
>
> The new path: keep script as behavior spec, pair with AI, ship now.

In one session, we turned `scribe.sh` into [`scriby`](https://github.com/nibzard/scriby): a Go CLI with explicit commands, deterministic JSON output, proper exit codes, and a release pipeline.

> That's the difference between "a script on my machine" and "a tool agents and humans can trust."

## One binary, done

The requirement: you install one binary. No README archaeology, no dependency hell.

`scriby` handles the rest:
1. Detects your platform
2. Downloads the `whisper-cli` runtime from GitHub releases
3. Pulls the model you asked for
4. Transcribes

ggerganov's [whisper.cpp](https://github.com/ggerganov/whisper.cpp) did the heavy lifting. We wrapped it in something you can call without reading a wiki.

## The gotcha

First release shipped. Users got:

```
Library not loaded: @rpath/libwhisper.1.dylib
```

In 2026, we're still dealing with dylib issues. Feels like 2015.

The fix: bundle fully self-contained binaries. First-run just works now.

> Scripts push this pain onto users. A proper CLI absorbs it.

## Usage

```bash
scriby run --model medium --language en ./meeting.wav
```

For an agent, there is a shortcut:

```bash
scriby run --agent ./meeting.wav
```

`--agent` means JSON output, no prompts, and a compact transcript. A human wants progress on the screen. An agent wants one answer that it can parse.

## What came after the one session

The first release, v0.1.0, went out on February 24, 2026. By September there were 12 releases, up to [v2.1.6](https://github.com/nibzard/scriby/releases). One session produced the tool. The later releases show what was missing:

| What was missing | What Scriby does now |
|---|---|
| Finding an old transcript | Keeps a local SQLite history, with `scriby history search "customer discovery"` |
| Continuing after a failure | `scriby retry <run_id>` runs a saved job again |
| A second engine | Runs Cohere Transcribe on Apple Silicon, next to Whisper |
| Knowing that a transcript is bad | Checks Whisper output for repeated text and stalled timestamps, and marks it `needs_review` |

Whisper can repeat one phrase for minutes, and the file still looks like a success. Scriby now ends such a run with exit code 5, so a script or an agent does not treat a broken transcript as a good one.

A single session builds what you asked for. The failure modes show up when you use it.

## A checklist for your own script

Before you ask an agent to turn a script into a CLI, decide on these:

1. **Behavior:** keep the script as the specification, and compare the output of both.
2. **Output:** JSON for machines, text for people, and never both on stdout.
3. **Exit codes:** separate "wrong usage", "failed", and "finished, but check this".
4. **Dependencies:** the binary fetches them or includes them. The user installs one thing.
5. **State:** one folder in the home directory, and a flag to move it.
6. **Release:** build for each platform in CI, then test the download on a clean machine.

The dylib error above is what you get without the second half of number 6.

## The takeaway

Look at your `~/bin`. Find the script you keep copying between machines.

If it provides real value, you can now promote it to a proper tool in hours, not weeks.

## Related on this site

- [AgentProbe](/agentprobe): test how well an agent uses your CLI.
- [How I built a Chrome extension with AI](/chrome-extension-ai): the same speed, with a store review at the end.
