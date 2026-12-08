---
title: "I Made My Local Model Think Twice. Perhaps It Helped."
description: "A loop adapter runs 16 layers of Qwen4 twice. It costs 29% in speed. Whether it buys quality is one word: perhaps."
tldr: "I benchmarked Qwen4-35B-A3B with and without a loop adapter on two hard one-file coding tasks with the Pi agent. The looped model passed the galaxy task 2 of 3 times against 1 of 3, but that is one sample. It was 16-29% slower. Neither arm wrote a working DEFLATE codec. Most runs ended mid-sentence, saying 'Let me'."
date: 2026-12-08
tags: [AI, LLM, BENCHMARK, AGENTS, LOCAL]
draft: false
author: "Nikola Balić"
topics: [Loop adapters, local LLMs, agent benchmarks, token budgets]
entities: [Qwen4, Pi coding agent, Claude Code, Apple M5 Pro]
answers_questions:
  - Does a loop adapter make a local model better at agentic coding?
  - How much speed does a loop adapter cost?
  - What does a token-limited agent benchmark measure?
---

What if you could take a model you already run on your laptop, make some of its layers run twice, and get more thinking for free?

That's what a loop adapter does. For [Qwen4-35B-A3B](https://huggingface.co/mlx-community/Qwen4-35B-A3B-4bit), the adapter makes layers 12 to 27 do a second pass. You add one flag to the server. The weights, the agent and the Mac stay the same.

So does it help an agent finish hard coding tasks? I asked Claude Code to find out. It built the harness, ran 12 samples overnight on my M5 Pro and wrote [the full report](https://nibzard.github.io/qwen4-loop-adapter/).

## Setup

The benchmark has two arms: `base` (the model as it is) and `looped` (with the adapter). Both ran inside the Pi coding agent. The agent shows how the model behaves when it must read files, write files and run commands.

Each sample got 160,000 output tokens. The slower arm gets more wall-clock time, so the quality comparison is independent of speed. Programs grade every file with pass/fail checks. No model acts as a judge.

## Two tasks

The galaxy page is one `galaxy.html` file with a 4,000-body gravity simulation, Barnes-Hut forces, a leapfrog integrator, pan and zoom. It has ten checks, and the physics ones compare the page's forces against a direct sum.

The codec is one `deflate.js` file that implements DEFLATE from scratch. The grader compares it with zlib on 24 streams and 10 round trips.

## What happened

| | `base` | `looped` |
|---|---|---|
| Galaxy full passes | 1 of 3 | 2 of 3 |
| Codec full passes | 0 of 3 | 0 of 3 |
| Decode speed | 122 tok/s | 87 tok/s |

![Galaxy task scores per run: base 1 of 3 full passes, looped 2 of 3](/images/20261208-qwen4-galaxy.png)

Looped won the galaxy page and also made the prettiest one. This is the best of the twelve:

<video src="/images/20261208-qwen4-galaxy-looped.mp4" poster="/images/20261208-qwen4-galaxy-looped.jpg" controls loop muted playsinline preload="metadata" width="960" height="600" style="width:100%;height:auto"></video>

The codec went the other way. The best `base` file decoded all 24 streams. The best `looped` file decoded 6. No file in either arm had a working encoder.

![Codec task: streams decoded per run, base 0, 24 and 0; looped 0, 6 and 0](/images/20261208-qwen4-codec.png)

The speed cost is the one stable result. The `looped` arm was 16% to 29% slower in every test.

![Looped server speed as a share of base: 71% to 84%](/images/20261208-qwen4-speed.png)

## Why the answer is "perhaps"

<blockquote class="featured-quote primary">
  <p>When two arms differ by one sample, the conclusion is one word: perhaps.</p>
  <cite><a href="https://nibzard.github.io/qwen4-loop-adapter/">Qwen4 with a loop adapter: a benchmark</a></cite>
</blockquote>

Three samples per cell are too few. The results inside one arm (100%, 10%, 100%) vary as much as the results between arms. One bash call hung for 33 minutes. The codec was too hard at this budget to separate the arms.

## Most runs ended with "Let me"

Only one run of twelve ended by itself. A token or time limit stopped the rest, and the last message of nine runs contained the words "Let me." The report draws this conclusion:

> A benchmark with a token limit measures what an agent has at the limit. In these runs, that was a plan.

That applies to any agent benchmark with a budget. The score records where the agent was when its budget ran out. In each of the eleven stopped runs, the agent was in the middle of a rewrite, an analysis or a promise of a clean file.

## So what do you do with it?

- Keep `base` as your default. The speed cost is real and the quality gain is one sample.
- Try `looped` for a second attempt at a single-page graphics task.
- With either arm, give the agent a generous token budget. Stop it as soon as the tests pass.

The per-run tables, the grader self-tests and all nine limitations are in [the full report](https://nibzard.github.io/qwen4-loop-adapter/).
