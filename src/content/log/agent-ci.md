---
title: "Making CLIs Agent-Friendly with Loops and Schemas"
description: "Building reliable agent tooling through loops, logs, and schemas."
date: 2026-02-17
tags: [AGENTS, AUTOMATION, CLI, TOOLING]
draft: false
tldr: "A CLI for my web automation agent, built through structured loops: a todo-backed backlog, schema validation, and a verification harness running 50 random web actions per cycle. Agent reliability isn't philosophy—it's loops and logs."
---

CLIs are great if you have fingers, patience, and a decent tolerance for "RTFM." Agents have none of those. They don't "remember" that one flag you always forget, they don't infer intent from vibes, and they will happily brick your flow by hallucinating a subcommand that never existed.

I wanted a CLI that I can hand to my web automation agent (OpenClaw) and say: go find things online, do actions, report back. Not "click around and hope," but execute with enough structure that I can debug what went wrong when it inevitably goes wrong.

So I started where boring people start: the OpenAPI JSON. Steel already has it. From there, I built a "looper." It's a bash script. Yes. It runs a single prompt in a loop. Think RALPH loop, but with a little more structure. I named it German Cousin Ralf, because if you're going to rely on a bash script, you might as well give it a name that sounds like it files taxes on time.

<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; border-radius: 8px; margin-bottom: 1.5rem;">
  <iframe style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" src="https://www.youtube.com/embed/Lv0s9THuwnY" title="Making CLIs Agent-Friendly with Loops and Schemas" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Beyond the code, the loop's main artifact is a todo JSON file that becomes the project's living backlog. The agent scaffolds tasks from a spec you give it (I began with a SPECS.md brain dump referencing the official Steel.dev API), then it picks what to do next. Crucially, it can add tasks as it discovers missing pieces. The list snowballed to ~140 tasks. That's not scope creep; that's reality being more detailed than your first draft.

Observability matters. A loop that produces "some code" isn't enough. A loop that produces a verifiable task graph is useful. To keep the agent from turning the backlog into a mess, I added a schema file that the agent maintains and validates against. Boring constraint, huge payoff: less randomness, more determinism, consistent re-runs.

Then I let it run. For two to three days. Codex 5.3 Spark (the super fast OpenAI model) chewing through tasks, wiring up commands, cleaning edges. At the end, I ran a second loop: the review loop. Prompt: "Review this as a senior engineer. Fix bugs. Simplify. Add missing tasks." You'd be surprised how much "polish" is just "remove the weird thing you thought was clever at 2am."

Finally, the third loop: Steel Web Loop. This one is a verification harness disguised as chaos. Each run, the agent picks a random useful web action—read headlines, scrape a page, navigate Wikipedia, whatever—and executes it end to end using the CLI it just built. After each run, it updates a lessons file: task chosen, commands used, what succeeded, what failed, what was learned. Fifty runs per loop. Some succeed, some eat glass, all leave a paper trail.

And that's the point. Iteration beats perfection. Every time. Agent reliability isn't a philosophical stance; it's loops, logs, schemas, and your tooling getting bullied into competence. Your opinion about AI won't matter. Your competitor's cycle time will. See the [tweet](https://x.com/nibzard/status/2023807296095076773).

## Related on this site

- [Why I built a tool to test AI's command line AX](/agentprobe): the same prompt and the same CLI, with a different result on each of five runs.
- [From Bash script to AI-native Go CLI in one session](/bash-script-to-ai-native-go-cli): a script that became a tool "agents and humans can trust".
