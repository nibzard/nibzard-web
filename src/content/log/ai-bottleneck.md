---
title: "The Real Bottleneck in AI Development: Humans"
description: "Agents now run in parallel by the dozen, and people still review one result at a time. Three bets from 2025, checked in 2026."
date: 2025-09-23
updated: 2026-12-25
tags: [AI, ORCHESTRATION, FUTURE, AGENTS]
tldr: "We're transitioning from linear AI coding assistants to orchestrated agent systems. The future isn't about humans using AI tools--it's about humans orchestrating AI processes."
draft: false
author: "Nikola Balić"
topics: [Agent orchestration, development workflow evolution, multi-agent systems, observability, process management]
entities: [VS Code, Claude Code, OpenAI Codex, Cursor, Devin, Cline, Aider, Amp]
answers_questions:
  - Why are humans the bottleneck in AI-assisted development?
  - What does the future of orchestrated agent systems look like?
  - How do you observe and manage complex multi-agent workflows?
---

Humans are the bottleneck in AI development. An agent can write code faster than you can read it, and most workflows still run through one person who prompts, waits, and reviews.

I wrote this in September 2025, when running several agents at once was a stunt. It is a menu option now, so I added [a check of my three bets](#december-2026-how-the-bets-look) at the end.

Software development has a classic three-act structure. We're living through Act Two, and most people don't realize it yet.

![Three-act structure diagram showing the classic narrative progression from setup through confrontation to resolution](/images/three-act-structure.png)
*Source: [Writing for Film: The Three Act Structure](https://thediscerningwriter.wordpress.com/2016/04/20/writing-for-film-the-three-act-structure/)*

**Act One** was the **craft era**. Individual developers writing code, line by line, function by function. Tools helped us type faster (IDEs, autocomplete, Stack Overflow searches), but the fundamental unit remained human intelligence applied to logical problems.

**Act Two** is the **assistant era**. We have AI that helps us code faster. Claude Code, OpenAI Codex, Cursor, Devin, Cline, Aider, Amp, smart tools that autocomplete thoughts, generate functions, debug errors. Still fundamentally human-driven, still linear, and mostly one-agent-per-human workflows.

**Act Three** is the **orchestration era**. This is where agents become cheaper than human labor and coordinate with other agents, where development transforms from individual craft to systematic process management. It's where we benefit from a massive exponent enabled by agents.

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'primaryColor': '#1f2937', 'primaryBorderColor': '#374151', 'primaryTextColor': '#f3f4f6', 'lineColor': '#6b7280', 'sectionBkgColor': '#111827', 'tertiaryColor': '#1f2937' }}%%
graph LR
    subgraph Act One: Craft Era
        A1[Individual Developers] --> A2[Writing Code Line-by-Line]
        A3[Human Intelligence] --> A4[Basic Tools]
    end

    subgraph Act Two: Assistant Era
        B1[AI Helps Humans] --> B2[Code Faster]
        B3[One Human, One Agent] --> B4[Linear Process]
        B5[Current Industry] --> B6[Standard]
    end

    subgraph Act Three: Orchestration Era
        C1[Agents Coordinate] --> C2[With Other Agents]
        C3[Systematic Process] --> C4[Management]
        C5[Exponential] --> C6[Complexity & Productivity]
    end

    A2 --> B1
    B4 --> C1
```

## The linear trap

Current AI coding tools follow the same pattern: one human, one agent, one linear process. You prompt, the agent responds, you iterate. Even the most sophisticated tools, and I've worked with most of them over the past year in dev tools, are single-threaded in this way.

Humans are really bad at multitasking. I've lived through months of **Agent Maxing** (running as many agents and burning as many tokens as possible), but there's an upper limit and painful risk of burnout. It can be done, but it takes a special type of human effort.

The promise was exponential productivity gains. The reality has been incremental improvements: faster autocomplete, smarter code generation, better debugging assistance. All valuable, but fundamentally limited by human throughput and creativity.

Humans are still the bottleneck. We prompt one agent at a time, review one output at a time, manage one workflow at a time. The agent's compute capacity vastly exceeds our ability to coordinate it effectively.

> This is like having a Formula One car but driving in city traffic. The infrastructure is the limitation, not the engine.

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'primaryColor': '#1f2937', 'primaryBorderColor': '#374151', 'primaryTextColor': '#f3f4f6', 'lineColor': '#6b7280', 'sectionBkgColor': '#111827', 'tertiaryColor': '#1f2937' }}%%
graph TD
    H[Human Orchestrator] --> O[Orchestration Layer]
    O --> A1[Agent 1: Planning]
    O --> A2[Agent 2: Coding]
    O --> A3[Agent 3: Testing]
    A1 --> S[Shared Context]
    A2 --> S
    A3 --> S
    S --> F[Final Output]
```

## Beyond human-scale processes

In the engineering companies I've worked with, B2C and B2B, development is never actually individual work. It's an orchestrated process: multiple people, steps, handoffs, verification loops.

We have Kanban boards, JIRA workflows, code review processes, CI/CD pipelines, all attempts to systematize complexity beyond what any single person can manage. But these processes were designed for human constraints: limited working memory, sequential attention, communication overhead.

What if we removed those constraints?

Agent orchestration means rethinking development workflows for systems that can:
- Process multiple contexts simultaneously
- Maintain perfect working memory across tasks
- Coordinate without communication overhead
- Scale compute resources dynamically
- Execute complex workflows without human supervision

The processes we build for AI agents can be exponentially more complex than anything humans could manage directly.

## The observability problem

Once you have multiple agents working in parallel, coordinating tasks, making decisions, how do you know what they're doing? How do you verify outcomes? How do you debug failures?

This is a trust problem as much as a technical one. Enterprise teams won't adopt black-box agent systems, no matter how impressive the output. They need observability, explainability, traceability.

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'primaryColor': '#1f2937', 'primaryBorderColor': '#374151', 'primaryTextColor': '#f3f4f6', 'lineColor': '#6b7280', 'sectionBkgColor': '#111827', 'tertiaryColor': '#1f2937' }}%%
graph LR
    subgraph Agent System
        A[Multiple Agents] --> P[Parallel Tasks]
        P --> D[Decision Points]
    end

    D --> O[Observability]

    subgraph Trust Pipeline
        O --> E[Explainability]
        E --> T[Traceability]
        T --> V[Verification]
        V --> Debug[Debugging]
        Debug --> Trust[Enterprise Trust]
    end
```

You need to see:
- What was planned vs. what was executed
- Which agents made which decisions
- How tasks were decomposed and coordinated
- What verification steps confirmed correctness
- Where failures occurred and why

Current single-agent tools sidestep this by keeping everything human-supervised. But orchestrated systems require new interfaces, new dashboards, new ways of understanding complex parallel processes.

## The orchestration infrastructure race

AI development tools are evolving from simple assistants to agent orchestration suites, faster than anything we've seen in dev tools.

Leading platforms are building infrastructure for coordinated agent workflows:

* **Multiple agents, isolated contexts**: parallel execution without collision, each agent working in separate contexts but coordinating through shared understanding.
* **Plan-first architecture**: before any code changes, establish shared understanding of scope, requirements, verification criteria. Create a contract that multiple agents can execute against simultaneously.
* **Observability throughout**: task dashboards showing real-time progress across parallel workstreams. Systems that explain what changed and why. Verification reports confirming each subtask meets its acceptance criteria.
* **Interface evolution**: multiple interfaces reflecting different orchestration needs, from IDE extensions to standalone orchestration platforms. The interfaces will evolve, but the core insight about systematic process management remains.

This is early-stage infrastructure and far from perfect. But the architectural decisions across the industry show that the builders understand the orchestration problem.

## Three bets that shape the future

Based on this experience and broader industry observation, I see three bets that will determine winners in the agent orchestration era:

**Bet 1: Process complexity will explode**
Human-designed workflows were constrained by what people could manage. Agent-orchestrated workflows can be exponentially more complex: more parallel streams, more verification loops, more sophisticated coordination patterns. Teams that embrace this complexity advantage will outproduce teams stuck in human-scale thinking.

**Bet 2: Interfaces matter more than models**
The foundational models will commoditize. GPT, Claude, Gemini, Zhipu, Kimi, Qwen, etc.; they'll all become good enough for most coding tasks. I have swapped my Claude with GLM-4.5 in Claude Code, and still have to figure out the differences. Competitive advantage shifts to orchestration interfaces: how effectively can you coordinate multiple agents? How clearly can you observe complex workflows? How quickly can you iterate on process design?

**Bet 3: Security becomes systematic, not reactive**
Current AI coding tools require post-generation security review. Orchestrated systems can build security into the workflow architecture: sandboxed execution environments, formal verification steps, automated compliance checking. Security stops being something you add afterward and becomes something the orchestration system enforces systematically.

## Why orchestration matters

Some teams in AI development have been building toward Act Three since day one. They expect development teams to orchestrate AI processes rather than use AI tools, with compute that scales exponentially and human oversight that stays strategic rather than tactical.

It's still early. There's significant execution risk across the industry, and the interfaces will evolve. But orchestration-first development feels directionally correct.

Most of the industry is still optimizing for Act Two. The teams preparing for Act Three will have exponential advantages when the infrastructure matures.

## December 2026: how the bets look

The tools for Act Three exist now. Claude Code lists [five ways to run agents in parallel](https://code.claude.com/docs/en/agents), and its [dynamic workflows](https://code.claude.com/docs/en/workflows) are built for dozens to hundreds of agents in one run. Amp shipped [spaces](https://ampcode.com/news/spaces) in November: one agent whose job is to start and coordinate other agents.

| Bet from 2025 | What I see now |
|---|---|
| Process complexity will explode | Yes, with limits. A workflow runs up to 16 agents at a time by default, and Claude Code's agent teams are still experimental and off by default. |
| Interfaces matter more than models | Half right. The interfaces did move up a level. But Amp, which hid the model on purpose, [brought back a model selector](https://ampcode.com/news/bye-bye-dial) in November, because the model also decides who pays. |
| Security becomes systematic | Too early to call. Isolation got better, with separate worktrees and cloud sandboxes. Isolation is only a part of security. |

The headline did not change. When Honeycomb moved its engineers to several agents at once, a growing number said that they were [losing track of the code their team was shipping](https://ampcode.com/notes/amp-at-honeycomb).

Writing the code got cheap. Knowing what you shipped did not.

## Related on this site

- [The agentic AI handbook](/agentic-handbook): 201 patterns, with orchestration as the largest category.
- [The orchestrated mind](/orchestrated-mind): the far end of this idea, and how much of it exists.
- [Why AI code still needs human nudges](/nudges): what the human in the loop is for.
