---
title: "Amp Code: What Sourcegraph Learned Building AI Agents"
description: "Lessons from Quinn Slack and Thorsten Ball on building the Amp coding agent, and what changed by December 2026."
tldr: "AI coding agents work best with inversion of control, curated context over comprehensive, usage-based pricing for real work, emergent behaviors over engineered features, rich feedback loops, and agent-native workflows. The revolution is here--adapt or be displaced."
date: 2025-05-28
updated: 2026-12-25
tags: [HUMAN, EXPERIENCE, AI, AGENTS]
draft: false
author: "Nikola Balić"
topics: [AI coding agent development, Sourcegraph experience, inversion of control, context management, multi-model orchestration]
entities: [Sourcegraph, Quinn Slack, Thorsten Ball, Amp Code, Claude Sonnet 4, OpenAI o3, Gemini 2.5 Pro, Amp Frontier Corporation]
answers_questions:
  - What is Amp Code, and is it still part of Sourcegraph?
  - What makes AI coding agents work in production versus demos?
  - How do you design context management for autonomous agents?
  - Why does inversion of control matter for AI agent effectiveness?
---

*What happens when you stop talking about AI and start shipping with it?*

Amp (often called Amp Code, after ampcode.com) is a coding agent that started inside Sourcegraph. This post collects what its builders learned in the first months of 2025. The lessons are from that time. The product has changed a lot since then.

## Amp in December 2026: what changed

| | When I wrote this (2025) | Now |
|---|---|---|
| Company | A product of Sourcegraph | [A separate company](https://ampcode.com/news/amp-frontier-corporation) since December 2, 2025 |
| Where agents run | Mostly on your computer, with background agents in the works | Also in [orbs](https://ampcode.com/docs/orbs), cloud sandboxes with one machine for each thread |
| Choosing a model | Amp chose for you | [A model selector](https://ampcode.com/news/bye-bye-dial) since November 2026, with a "Staff Pick" if you do not want to choose |
| The Oracle | A separate, stronger model for hard questions | Part of the [Task subagent](https://ampcode.com/docs/models-and-subagents), or a plugin if you want your own model for it |
| Price | Pay for what you use | [Free with your own model subscription or keys](https://ampcode.com/news/free-agent). [Paid tiers](https://ampcode.com/docs/pricing) start at $20 per month |

Two of the lessons below aged well: context matters more than prompts, and an agent needs feedback that it can check. The pricing lesson only half survived. Good agent work still costs real tokens, but you can now bring the tokens yourself.

## What the team learned in 2025

While the tech world obsesses over benchmark scores and whether GitHub Copilot will replace programmers, a team at Sourcegraph has been building an AI coding agent that works in practice.

I've been listening to Quinn Slack and Thorsten Ball document their journey in [**"Raising an Agent"**](https://www.youtube.com/watch?v=Cor-t9xC1ck&list=PL6zLuuRVa1_iUNbel-8MxxpqKIyesaubA), a real-time diary of building an AI-powered coding assistant. Much of it runs against the usual assumptions about AI tools.

Most AI coding products feel like expensive toys. Here's why theirs doesn't.

<div class="alert alert-warning">
  NOTE: This article was generated with assistance from Gemini 2.5 Pro (summaries) and Claude 4 Sonnet (writing) with human editing. Source material: <a href="https://gist.github.com/nkkko/f1ad5e9122ab97b4ed5555f3d22b9c68">Raising an Agent Podcast Summary</a>.
</div>

![Amp Code](/images/250528_ampcode.jpg)

## The inversion of control: stop micromanaging your AI

The biggest shift is psychological.

Most developers approach AI like fancy autocomplete: craft the perfect prompt, get the perfect code. Thorsten and Quinn work the other way around.

"There's a significant mindset shift from traditional prompting to an agentic approach," Thorsten observes.

<div class="featured-quote primary">
<p>It's a big bird, it can catch its own food... you just have to present it with the food somehow.</p>
</div>

This "inversion of control" means giving the AI tools and high-level goals, then letting it figure out the orchestration.

**Traditional model:** You're a puppeteer controlling every movement.

**Agentic model:** You're a product manager setting objectives and letting your team figure out execution.

The AI decides which files to examine, what tools to use, how to self-correct when things go wrong.

This requires trust that most developers aren't ready to give. We're control freaks by nature, trained to distrust magic. But the magic is in rich feedback loops and iterative correction.

## Context is sacred, but not how you think

Every AI discussion eventually devolves into context windows and token limits. The Amp team cares about curation: what goes into the context matters more than how much.

<div class="featured-quote secondary">
<p>Whatever is in the agent's context window heavily biases its output... irrelevant or misleading information can derail it.</p>
</div>

This led them to create specialized sub-agents with their own context windows, so noisy intermediate steps don't "dirty" the main agent.

Think of context like a surgical operating room: sterile, purposeful, containing exactly what's needed for the procedure.

Most AI tools dump everything they can find into context, hoping more information equals better results.

<div class="featured-quote unattributed">
<p>Curated context beats comprehensive context. Every time.</p>
</div>

The best AI coding experiences feel like briefing a competent colleague. You give the essential background, point to relevant examples, and trust them to ask good questions.

## The "no token limit magic" is real

The prototype that Quinn and Thorsten built, now a product called [Amp](https://ampcode.com/manual), works so well partly because they ignored cost optimization entirely.

While other tools aggressively compress prompts and limit context to control expenses, their agent had free rein to think, reason, iterate.

<div class="featured-quote primary">
<p>A key reason for the prototype's current effectiveness is the lack of aggressive optimization for token limits. This allows the agent to use more context, perform more internal reasoning steps, and self-correct.</p>
</div>

That's hard to fit into a business model. How do you offer flat-rate pricing when your best experience costs $5-15 per generated pull request?

Quinn spent $1000 in a month of prototype usage. My own spending over the past few months hovered around $500 on average. Costs like that would be prohibitive for most consumer AI products, but they're trivial compared to developer salaries.

<div class="featured-quote accent">
<p>The implication is stark: usage-based pricing isn't a bug, it's a feature.</p>
</div>

The most powerful AI coding tools will cost real money because they do real work. The $20/month subscription model works for chat interfaces and simple autocomplete, but breaks down when AI agents start replacing hours of human labor.

## The oracle and the worker: a multi-model approach

The Sourcegraph team's latest breakthrough is a system for using multiple models strategically. They've implemented an ["Oracle" pattern](https://agentic-patterns.com/patterns/oracle-and-worker-multi-model/) that challenges the idea of a one-size-fits-all AI.

These were the models in July 2025. The split matters more than the names.

**The Worker (Claude Sonnet 4):** A fast, capable, and cost-effective agent that handles the bulk of the tool use and code generation.

**The Oracle (OpenAI o3 / Gemini 2.5 Pro):** A more powerful, "smarter" (and more expensive) model used for high-level reasoning, architectural planning, and debugging complex issues.

The main agent can be explicitly told to "Ask the oracle" when it gets stuck or needs a better strategy.

<div class="featured-quote primary">
<p>The Oracle sub-agent reviews the main agent's work and suggests a better solution. This allows for high-level course correction without polluting the main agent's context with extensive exploration.</p>
</div>

The most expensive models stay reserved for the tasks where their reasoning matters most, which keeps the cost manageable.

## The grain of the model: why AI lab philosophies matter

The differences between AI models run deeper than benchmarks suggest. Sourcegraph's journey shows that each major AI lab embeds distinct philosophies into their models through intentional choices during training and reinforcement learning.

<div class="featured-quote primary">
<p>The specific capabilities and behavioral tendencies of an LLM—its "grain"—are shaped by intentional choices during pre-training, fine-tuning, and RL.</p>
</div>

**Anthropic's Philosophy:** Building "practical iterative agents" that excel at figuring things out through environmental feedback. Think of Claude Sonnet 4 as a coding partner that tries, fails, learns, and tries again, rather than a one-shot code generator.

**The Alternative Approach:** Other models may be optimized more for zero-shot, single-turn generation: impressive in demos, less adaptable when things go wrong.

This philosophical difference shows up in practice. Thorsten notes that Claude Sonnet 4 is significantly more "eager" to use tools, especially spawning sub-agents for complex tasks. When editing YAML frontmatter across 36 blog posts, it intelligently used `glob` then *spawned four separate sub-agents* to distribute the workload.

<div class="featured-quote secondary">
<p>Each sub-agent operates within its own context window. The main agent doesn't get overwhelmed by processing all 36 files—it only needs to manage the sub-tasks.</p>
</div>

Knowing a model's "grain" helps you choose the right one for the job. No single model will rule them all.

## Emergent behaviors trump engineered features

The most exciting capabilities weren't planned. They emerged from giving the AI enough autonomy and feedback.

When Thorsten asked the agent to build a recording feature, it generated the code and a testing plan. When an edit failed, the agent tried alternative approaches, added debug statements, fixed its own bugs.

### The sub-agent revolution

The biggest surprise was sub-agents: AI systems spawning other AI systems to handle parallel work. Nobody engineered this. The AI started to split complex tasks and distribute them across multiple context windows.

In the YAML frontmatter example, instead of processing 36 files sequentially within a single context window, Claude Sonnet 4 automatically spawned four sub-agents. Each agent got a fresh context window and handled roughly 9 files.

This sub-agent strategy solves one of the biggest limitations of current AI systems: context window management for complex, multi-file operations.

<div class="featured-quote secondary">
<p>Each sub-agent operates within its own context window. The main agent doesn't get overwhelmed by processing all 36 files—it only needs to manage the sub-tasks.</p>
</div>

<div class="featured-quote secondary">
<p>The agent sometimes performs tasks or uses tools in ways the developers didn't explicitly design for but are highly effective.</p>
</div>

Traditional software development wants defined interfaces and predictable behavior, while agents do better with flexibility. So build platforms, not products: environments where AI can surprise you, rather than rigid workflows that constrain it.

## The background agent: AI that works while you sleep

Quinn and the Sourcegraph team are building background agents that can work on complex, long-running tasks (10-15+ minutes) without requiring constant supervision.

You're at your kid's soccer game. You pull out your phone, describe a feature you want built, kick off a background agent, and get results when you're ready to look.

<div class="featured-quote primary">
<p>The ability to delegate longer-running, complex tasks to an agent that works asynchronously represents a fundamental shift in how we think about development work.</p>
</div>

**The feedback loop problem**

How do you give an AI rich feedback when you're not actively supervising it? Their answer is Continuous Integration.

Background agents push code, CI runs tests and linters, and the agent uses this pass/fail diagnostic output to iterate and improve. This is more practical than trying to perfectly replicate every developer's complex local environment in a cloud sandbox.

<div class="featured-quote secondary">
<p>Using existing CI as the feedback mechanism is more scalable and often already in place. The asynchronous nature makes CI latency acceptable.</p>
</div>

**The cloud IDE analogy**

Quinn draws a parallel to Cloud IDEs. In theory, they offer perfect, consistent environments accessible anywhere. In practice, adoption has been limited outside of tech giants like Meta and Google.

The problem is the "long tail" of issues: missing extensions, flaky language servers, incompatibility with local tools. Cloud IDEs often become the neglected third wheel in development workflows.

For AI agents, that means a feedback mechanism that works matters more than a perfect replica of the development environment.

## The human as strategist, not just prompter

As the agents become more capable, the human's role evolves. The [latest videos](https://youtu.be/hAEmt-FMyHA?si=LOAy9xZZSLLKjP6B) show Thorsten moving beyond simply assigning tasks to actively directing the agent's strategy.

He now gives meta-instructions that shape the problem-solving process itself:

**"Use as many subagents as you want."** - This explicitly encourages the agent to parallelize its workload, a key to solving complex refactoring tasks efficiently.

**"Ask the oracle whether there isn't a better solution."** - This prompts the agent to use its multi-model capability for strategic review, with a more powerful model giving a second opinion.

<div class="featured-quote secondary">
<p>This is the next level of human-AI collaboration. The developer becomes an architect and a manager, guiding a team of agents, choosing the right tools (and models) for the job, and intervening at strategic moments.</p>
</div>

The goal shifts from crafting the perfect initial prompt to building an intuition for when to let the agent work autonomously, when to nudge it with a suggestion, and when to bring in a specialist "oracle" to rethink the entire approach. This is the learnable skill of "Raising an Agent."

## The evolution of human-agent collaboration

Thorsten's workflow has evolved significantly since the early days of letting the agent "rip" on entire features.

Now they split the work:

1. The agent implements a rough version of Thorsten's architectural idea
2. The human manually refines and "moves the guardrails," a nuanced process that's hard to capture in a single prompt
3. The agent handles focused tasks like UI components or type fixing

<div class="featured-quote accent">
<p>The most effective human-agent collaboration isn't about perfect prompts—it's about iterative refinement and clear division of labor.</p>
</div>

This pattern suggests that the future of AI coding is collaboration rather than replacement: humans handle high-level architecture and nuanced refinement, while AI handles implementation and focused tasks.

Humans are still better at "moving guardrails": the subtle adjustments that emerge from deep understanding of context, user needs, and system constraints.

## The death of perfect code

When code becomes "cheaper" to generate, our relationship with code quality changes too.

<div class="featured-quote primary">
<p>Code exists on a spectrum from beautifully handwritten to large, autogenerated files. AI will push more code towards the generated end, but it's generated by an agent and modifiable by an agent.</p>
</div>

Worrying about camel case versus kebab-case becomes irrelevant when you're operating at the level of architectural decisions and system design. The developer's role shifts from "typing code" to "drawing the lines" for the AI to fill in.

Traditional "bad code" concerns stem from human misunderstanding that could be repeated and scaled. AI-generated "bad code" is different: more random than systematic, often easily fixed with better instruction rather than fundamental rethinking.

## Rich feedback beats perfect prompts

The AI coding tools that work in practice prioritize feedback loops over prompt engineering. Successful teams give the AI compiler errors, test results, diagnostics, and real-world validation.

<div class="featured-quote accent">
<p>Instead of perfecting prompts, it's more effective to give the agent rich, iterative feedback.</p>
</div>

Human developers work the same way. We rarely get things right the first time, but we're good at using feedback to get there.

The best AI coding sessions feel like a conversation. The AI proposes, you respond, it adjusts, you clarify, it refines.

It requires patience and a different mental model than traditional tools, but produces dramatically better results.

## The future belongs to agent-native workflows

Current codebases and development workflows were designed for human limitations: linear thinking, limited working memory, sequential task execution.

AI agents have different constraints and capabilities, so our tooling and practices need to change.

<div class="featured-quote primary">
<p>Codebases will adapt to agents. The incentive to create an agent-friendly environment is high because agents can potentially provide massive productivity gains.</p>
</div>

This means changes to how we structure projects, manage dependencies, and define interfaces, not just better documentation or cleaner APIs.

Agent-native development might include:
- Richer diagnostic tooling that AI can interpret
- More granular test suites that provide specific feedback
- Codebases structured for AI comprehension, not just human readability
- Git workflows that capture intent and context, not just changes

Models are improving so quickly that investing heavily in a specific UI paradigm might lead to it becoming outdated as model capabilities change how users want to interact.

## The social layer matters more than the technical layer

One of the most surprising things the Sourcegraph team found is that adoption depends on social proof and shared learning more than technical capability.

Developers need to see other developers using these tools successfully before they'll trust them with real work.

<div class="featured-quote secondary">
<p>Seeing how others successfully prompt and use the agent is vital for wider adoption and learning.</p>
</div>

This mirrors the early days of Git. Shared workflows and best practices mattered as much as the underlying technology.

The best AI coding tools will also help people learn and share what they know.

## What this means for developers

The successful developers of tomorrow won't be those who can type code fastest or memorize the most APIs. They'll be those who can effectively guide and collaborate with AI systems.

This requires a new skill set:
- Product thinking over implementation details
- Systems architecture over syntax mastery
- Feedback and iteration over perfect first attempts
- Trust and delegation over control and micromanagement

The transition won't be comfortable. It requires abandoning deeply held beliefs about craftsmanship, control, the value of hand-written code.

But the productivity gains are too significant to ignore, and the competitive advantage is too large to cede to others.

## The uncomfortable truth

What AI does to programming:

<div class="featured-quote unattributed">
<p>Not the replacement of programmers. The transformation of programming into something closer to product management and system design.</p>
</div>

The tedious work of translating ideas into syntax becomes automated. The creative work of solving problems and architecting solutions becomes more important than ever.

It's liberating because it frees us from the drudgery of boilerplate and syntax errors. It's terrifying because it challenges core assumptions about what makes a good developer and what programming work is worth paying for.

We're witnessing the fastest consolidation in the history of developer tooling.

The teams and companies that embrace this shift early (accepting higher costs for better outcomes, building agent-native workflows, developing new collaboration patterns) will have significant advantages over those clinging to traditional approaches.

AI will change how we work. The open question is whether we'll adapt quickly enough to benefit from it rather than be displaced by it.

---

<div class="featured-quote accent">
<p><em>The future of coding isn't about humans versus AI--it's about humans with AI versus humans without it. The choice of which side to be on is still ours to make.</em></p>
</div>

*Blink, and you might miss it.*

## Practical tips for AI-driven development

From Sourcegraph's real-world experience building with AI agents:

**Browser Interactions**
Use a Playwright MCP (Model Context Protocol) server to allow agents to take screenshots and iterate on UI changes in real-time. This creates a rich feedback loop for visual development.

**UI Development**
Implement simple Storybook pages (even static HTML) for UI iteration. The Amp team had a public storybook page that showed how well this works for agent-driven UI development. I did something very similar for this blog, I have just called it [elements](https://nibzard.com/elements).

**Authentication Bypass**
Use environment variables (like `USERNAME=auth_bypass`) to allow agents to navigate local development applications without handling complex auth flows.

**Seed Data Generation**
Give agents `psql` access and ask them to generate seed data for development databases. This removes friction and lets agents work with realistic data scenarios.

<div class="featured-quote secondary">
<p>The best AI coding setups remove friction and provide rich feedback loops, not perfect replication of human workflows.</p>
</div>

These tips come from hundreds of hours of real agent usage.

## Related on this site

- [What makes a great coding agent](/great-coding-agent): 10 principles that separate a useful agent from a flashy demo.
- [Why senior engineers overlook small AI wins](/vacuum): why the most experienced developers are the most skeptical about AI coding tools.
