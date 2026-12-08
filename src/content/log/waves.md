---
title: "From Code to Outcomes"
description: "Prompts, loops, harnesses, factories. Each wave of coding agents fixes one constraint and exposes the next one."
tldr: "The waves of agentic coding are layers, not hype cycles that replace each other. Each one solves a bottleneck and reveals the next: intent, action, knowledge, persistence, reliability, scale. NBER data shows commits up 240% but releases up only 30%. The next bottleneck is verification, and after that, value."
date: 2026-12-08
tags: [HUMAN, OPINION, AI, AGENTS]
draft: false
author: "Nikola Balić"
topics: [Agentic software engineering, Ralph loops, Harness engineering, Software factories, Agentic verification, Supervision levels, AI productivity]
entities: [Addy Osmani, OpenAI, Stripe, Momentic, PostHog, Geoffrey Huntley, NBER, Internal Agents Map, Stack Overflow]
answers_questions:
  - What are the waves of agentic software engineering?
  - Why do AI coding productivity gains shrink between commits and releases?
  - How do Stripe Minions and OpenAI harness engineering differ?
  - Why shouldn't a coding agent verify its own work?
  - What comes after software factories?
---

Every few months my feed agrees on a new word. Prompt engineering. Agents. Context engineering. Ralph. Harnesses. Loop engineering. Software factories. Then somebody draws the chart: a row of hype curves, each one rising while the last one dies.

The old waves don't die. They become infrastructure. Nobody posts about context engineering anymore because it just works now. LLMs got smarter, harnesses got better. The problem is still there. It is just solved enough to be boring.

Each wave fixes a bottleneck and uncovers the next one.

![Overlapping waves of agentic software engineering from 2022 to 2028: prompts, agents, loops, harnesses, factories, verification, adaptation and outcomes. Each wave is larger than the last; waves after today are dashed forecasts.](/images/agentic-waves.png)

## The bottleneck moves

| Wave | The complaint it answered |
|---|---|
| Prompt engineering | The model doesn't understand what I want. |
| Autonomous agents | I still have to do every action myself. |
| Context engineering & specs | The agent nerfs itself. |
| Persistent loops (Ralph) | The agent stops before it's done. |
| Harness & loop engineering | The agent is unreliable. |
| Software factories | One agent can't do all the work. |
| Verification engineering | We can't trust or review all the output. |
| Adaptive engineering systems | We can't hand-tune every workflow. |
| Outcome engineering | We ship software, not necessarily value. |

The first six happened. The last three are my guess.

The waves stack. A [Ralph loop](https://ghuntley.com/ralph/) is the innermost thing: one agent, one task, run until done. I wrote about [the loop](/theloop) in 2025 and built [Looper](/looper-article) around the same idea while Geoffrey Huntley was pushing Ralph. The pattern later [landed as an official Claude Code plugin](/christmas-moment). A harness puts walls and sensors around that loop; I've written about [what a good one needs](/great-coding-agent) and [how long runs fail without one](/harness). A factory runs many harnessed loops at once. Each layer sits on the one before.

## Two factories, two bets

"Software factory" sounds like one idea. The teams running one made different bets.

| | [Stripe Minions](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) | [OpenAI harness](https://openai.com/index/harness-engineering/) |
|---|---|---|
| Humans write code | No, for minion PRs | No |
| Humans review code | Yes | Agents review agents; humans check outcomes |
| Quality signal | Linters, CI, 3M+ tests, then a human | Layered architecture, custom linters, observability |
| Scale claim | 1,300+ PRs merged per week | ~1M lines, ~1,500 PRs, 3–7 engineers, 5 months |

The numbers are self-reported and measure different things. They are not a productivity ranking.

OpenAI kept a million lines sane with strict dependency rules, structural tests, per-change observability, and background agents that open small cleanup PRs. Their summary: "Humans steer. Agents execute."

Both still lean on the agent's own tests, and agents test what they built instead of what they should have built. Momentic [audited 1,000 AI-authored unit tests](https://stackoverflow.blog/2026/11/13/your-coding-agent-shouldn-t-grade-its-own-homework) in their monorepo and found 9.6% were useful checks. Their fix is a separate QA agent. It gets the original requirements and the running app, and nothing else: no conversation history, no knowledge of the implementation. The coding agent cannot edit a test it never sees. That choice matters more than how many agents you run.

At Steel we tracked these systems in the [Internal Agents Map](https://internal-agents.com/), a catalog of 53 agents that companies built for their own work. The map grades each one by [supervision level](https://internal-agents.com/definitions). Level 3 is work-product review: a person reads the implementation. Level 4 is outcome review: a person checks tests and behavior instead. Level 5 is exception-only. [Stripe Minions](https://internal-agents.com/agents/stripe-minions) sit at level 3. [PostHog's StampHog](https://internal-agents.com/agents/posthog-stamphog) approves eligible pull requests at level 5, and its rule is worth copying: deterministic gates come first, and the LLM "may tighten but never loosen a gate." Most of the map [stops at a draft reviewed by a person](/agent-shaped). The gap between level 3 and level 4 is the next wave.

## More code, not more software

The best evidence for where this goes is a [NBER working paper](https://www.nber.org/papers/w35275) by Demirer, Musolff and Yang, *Writing Code vs. Shipping Code*. They matched AI usage telemetry against the activity of more than 500,000 GitHub developers.

For autonomous coding agents, commits rise 240%. Projects rise 80%. Actual releases rise 30%. Across four software marketplaces, the number of new apps jumped and total usage did not move.

<blockquote class="featured-quote primary">
  <p>Large task-level AI productivity gains have therefore translated only partially into shipped and used software thus far.</p>
  <cite><a href="https://www.nber.org/papers/w35275">Demirer, Musolff and Yang, NBER Working Paper 35275</a></cite>
</blockquote>

Commits ×3.4, releases ×1.3, usage flat. The authors call it a weak-link problem: the human steps in the chain hold the gains back. (Two of the authors consult for Microsoft.) I called it [the real bottleneck](/ai-bottleneck) in 2025, with less data.

Stack Overflow's [Coding agents are giving everyone decision fatigue](https://stackoverflow.blog/2026/05/21/coding-agents-are-giving-everyone-decision-fatigue/) describes where the pressure goes: to reviewers, security, ops, and whoever has to make the call. That is [the work after the code](/after-code). A factory in an [immature org](/dark-factory) moves the pile to the next desk.

## What comes next

Three waves, in decreasing order of confidence.

**Verification engineering (now–2027).** In August 2025 I wrote that pipelines would become ["assurance factories"](/outcome-liability): spec, generate, verify, deploy, with a gate at each step. Addy Osmani [put it plainly in October](https://addyo.substack.com/p/agentic-verification): "the major bottleneck is not code-writing but the ability to verify." The work is systems that produce evidence: end-to-end tests, property-based and differential tests, strong types, executable specs, architecture rules as linters, independent QA agents. In map terms, teams move from level 3 to level 4. Humans read evidence instead of diffs. And [engineers own the outer loop](https://addyosmani.com/blog/own-the-outer-loop/): your name is still on what ships. For a single agent, the same idea is [checks instead of memory](/agent-checks).

**Adaptive engineering systems (2027–2028, forecast).** The factory improves itself. A failed task becomes a new eval, a lint rule, a skill, better context. The engineering system changes like code: tested, reviewed, rolled back. Pieces exist, like [trace replay as memory](/self-healing-agents) and the [patterns in the handbook](/agentic-handbook). Nobody runs the whole loop yet.

**Outcome engineering (2028+, speculative).** Analytics, feedback, experiments, implementation, deploy and measurement in one loop. The system asks whether the thing was worth building.

Together, these are loops inside loops at different speeds:

1. **Execution loop** (minutes): an agent works a task until the checks pass.
2. **Factory loop** (hours): many execution loops, scheduled, harnessed, merged.
3. **Improvement loop** (days): failures become better constraints, evals and context.
4. **Outcome loop** (weeks): real usage decides what the factory builds next.

**Every outer loop needs feedback it cannot game.** That is the separate QA agent, applied at every level. A self-improving system with no independent signal gets better at the wrong metric, faster. The [LEAF paper](https://onlinelibrary.wiley.com/doi/10.1111/exsy.70442) in *Expert Systems* draws a similar split into control, execution and assurance planes.

## The words

This is the curse of naming things. The moment a pattern gets a name, it also gets a death date. Most of the vocabulary will not last. "Vibe coding" describes a mood. "Ralph" will go as a label while the loop stays in every tool. "Software factory" already means different things to every team running one, and "dark factory" fits little real code. Context, specs, harnesses and verification will last, because each names a problem that does not go away.

## Trust gets cheaper

I have seen no adoption data that says factories have peaked, and the people running them are still scaling. The teams that win will have the most **verified value per unit of human attention, compute and maintenance**, not the most agents or the most commits.

Every wave so far has made code cheaper. The next ones have to make trust cheaper.
