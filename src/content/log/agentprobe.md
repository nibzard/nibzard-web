---
title: "AgentProbe: Test How Well AI Agents Use Your CLI"
description: "An open-source tool that runs AI agents against your CLI and grades it. In 2025, vercel deploy succeeded in 40% of runs."
tldr: "Built AgentProbe to test how AI agents interact with CLI tools. Even simple commands like 'vercel deploy' show massive variance: 16-33 turns across runs, 40% success rate. The tool reveals specific friction points and grades CLI 'agent-friendliness' from A-F. Now available for Claude Code MAX subscribers."
date: 2025-07-26
updated: 2026-12-25
tags: [HUMAN, AI, AGENTS, DEVELOPER-TOOLS, OPEN-SOURCE]
draft: false
author: "Nikola Balić"
topics: [CLI testing for AI agents, agent experience (AX), tool friction analysis, command-line interface design, developer tool quality]
entities: [Vercel, Claude, AgentProbe, Mathias Biilmann, OAuth, Claude Code MAX]
answers_questions:
  - How do you test whether CLIs are agent-friendly?
  - What causes AI agents to fail when using command-line tools?
  - Why does agent experience (AX) matter for developer tool adoption?
---

AgentProbe is an open-source tool that runs an AI agent against your command line tool and shows where the agent gets stuck. This is what one test showed.

Five runs with the same prompt, the same agent, and the same CLI gave complete chaos.

Claude running `vercel deploy` took anywhere from 16 to 33 turns to complete. The success rate was a miserable 40%.

![AgentProbe in action](/images/20250728_agentprobe.jpeg)

And this was the simplest possible case, not a complex multi-step deployment.

## The Reality Check We Needed

<blockquote class="featured-quote primary">
Even simple commands become Sisyphean tasks when AI agents can't parse ambiguous outputs or recover from edge cases.
</blockquote>

I've pushed 50+ projects with AI agents in recent months. Agents don't fail because they're dumb. They fail because our tools are hostile.

Watch Claude spiral for hours clicking an unclickable interface. Watch it misinterpret error messages written for humans who can read between lines. Watch it retry the same failing command because the output gives zero actionable feedback.

So I built [AgentProbe](https://github.com/nibzard/agentprobe).

## What AgentProbe actually does

It runs CLI scenarios (tailored prompts) through AI agents and measures what happens.

```yaml
  ---
  model: opus
  max_turns: 50
  ---
  Deploy this Next.js application to production using Vercel CLI.
  Make sure the deployment is successful and return the deployment URL.
```

It also analyzes *why* agents struggle:

- **Turn count variance**: How predictable is the interaction?
- **Success patterns**: What conditions lead to completion?
- **Friction points**: Where exactly do agents get confused?
- **Recovery ability**: Can the agent self-correct or does it death-spiral?

Each scenario gets an **AX Score** (Agent Experience Score), drawing from [Mathias Biilmann's](https://www.linkedin.com/in/mathias-biilmann-christensen-a5a3805/) framework for designing [Agent Experience](https://biilmann.blog/articles/introducing-ax/). Just like school, but for how well your CLI plays with artificial intelligence.

## The uncomfortable truth about developer tools

What I saw when I ran AgentProbe on popular tools:

**Authentication flows** assume human interaction. Multi-step OAuth dances that require browser windows? Agent killer.

**Error messages** assume context humans have but agents don't. "Permission denied" means nothing without knowing *which* permission or *why* it was denied.

**Success states** often rely on visual cues or implicit understanding. Agents need explicit, parseable confirmation.

<blockquote class="featured-quote secondary">
Do we need better AI agents or better tools?
</blockquote>

## The $0.15 deploy that changes everything

That chaotic Vercel deployment took 13 turns, 22 messages, and $0.15 in Claude credits.

For a human developer, running `vercel deploy` takes seconds and costs nothing beyond the service itself. For an AI agent, it's a multi-turn negotiation with ambiguous outcomes and real monetary cost.

That isn't sustainable if agents are going to handle routine deployments, testing, and maintenance.

## Why this matters now

The competitive advantage is shifting. Everyone will have access to frontier models, so the edge is building tools that agents can actually use.

AgentProbe shows you the specific friction points to fix.

## You can use it with Claude Code MAX subscription

<blockquote class="featured-quote accent">
Fun update: AgentProbe now works with OAuth tokens from Claude Code MAX subscriptions. Test your tools without agent API costs.
</blockquote>

Create a token with Claude Code, save it to a file that only you can read, and pass the file to AgentProbe:

```bash
claude setup-token
(umask 077; echo "your-oauth-token" > ~/.agentprobe-token)
uvx --from git+https://github.com/nibzard/agentprobe.git agentprobe test vercel --scenario deploy --oauth-token-file ~/.agentprobe-token
```

The irony isn't lost on me. I built a tool to test AI agent interactions, and it needs AI agents to run. It's turtles all the way down.

But we're building for a world where AI uses our tools as much as humans do. Maybe more.

## The path forward

AgentProbe is open source because this problem is bigger than any one tool or company. What the test runs have taught us so far:
- Explicit is better than implicit
- Structured output beats human-readable prose
- Single-step operations outperform multi-step wizards
- Deterministic behavior trumps flexible options

## What an agent-friendly CLI looks like in 2026

The numbers above are from July 2025 and describe the Vercel CLI of that time. The current one is a good example of what to copy. From the [Vercel CLI docs](https://vercel.com/docs/cli/deploy) in December 2026:

| Friction in 2025 | What the CLI does now |
|---|---|
| Prompts that wait for a human | `--non-interactive` turns them off, and it is the default when the CLI detects an agent |
| Output written for eyes | `--json` gives one JSON document on stdout |
| A browser login before the first deploy | `--temporary` deploys without a login and returns a claim URL |
| "Did it work?" | [Exit codes](https://vercel.com/docs/cli/global-options) separate a failed operation (1) from wrong usage (2) |

You can check your own CLI against those four rows before you run a single test. If an agent has to guess on any of them, start there.

## Start testing your tools

Run AgentProbe against your CLI without installing it using uvx:

```bash
uvx --from git+https://github.com/nibzard/agentprobe.git agentprobe test vercel --scenario deploy
```

One run tells you little, because the variance is the point. Repeat the scenario:

```bash
uvx --from git+https://github.com/nibzard/agentprobe.git agentprobe test vercel --scenario deploy --runs 5
```

AgentProbe is currently in early development and needs help from the community. Found issues? Have ideas? [Contribute on GitHub](https://github.com/nibzard/agentprobe) to help build better AI-native tools.

Share your results on X (formerly Twitter) and tag [@nibzard](https://x.com/nibzard). The more data we collect, the better we understand how to build for both human and artificial users.

The winning tools will be both human-friendly and agent-friendly.

## Related on this site

- [From Bash script to AI-native Go CLI](/bash-script-to-ai-native-go-cli): the same rules applied to a tool of mine.
- [Mastering Claude Code](/claude-code): the cheat sheet for the agent that AgentProbe runs.
