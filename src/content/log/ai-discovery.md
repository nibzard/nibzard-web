---
title: "40% of Signups This Week Came From AI Recommendations"
description: "In one week, 40% of new steel.dev users came from AI recommendations. How to measure AI discovery for your own product."
tldr: "Checked onboarding responses. Exactly 40% of new users in the last seven days found steel.dev through AI tools. Not Google. Not ads. Users told us this during signup."
date: 2026-02-23
updated: 2026-12-25
tags: [AI, DISCOVERY, DEVTOOLS, GROWTH]
draft: false
author: "Nikola Balić"
topics: [AI recommendations, User acquisition, Developer tools, Discovery surfaces, Agent procurement]
entities: [steel.dev, ChatGPT, Perplexity, Claude]
answers_questions:
  - How do you measure how many users come from AI recommendations?
  - How are developers discovering new tools in 2026?
  - What happens when AI becomes the primary discovery channel?
  - Will agents eventually make procurement decisions autonomously?
---

In one week of February 2026, 40% of new steel.dev signups came from AI recommendations. That was one product and one week, so in December I added [a second data point](#a-second-data-point-this-site) and [a way to measure it yourself](#how-to-measure-ai-discovery).

I checked our onboarding flow for the last seven days.

Exactly 40% of new signups came through AI recommendations. That number comes from users themselves: we ask during onboarding how they found us. Someone asked ChatGPT, Perplexity, or Claude for a browser automation solution, and the AI pointed them to us.

The people building AI agents are discovering infrastructure through AI assistants. The channel matches the customer.

We still position ourselves as browser infrastructure. But the majority of actual use cases is giving browsers to agents. [The web isn't being replaced; it's being operated](/agent-web). The product positioning catches up slowly, but the users are already there.

If today's users find us by asking AI, tomorrow's users might not ask at all. Their agents will decide.

You need a browser session for a workflow. Your agent researches options, evaluates tradeoffs, picks one, integrates it. You don't know which product. You don't care. The agent handles procurement the same way it handles config or deployments.

We're not there yet. But if 40% of discovery is already AI-mediated, the next step isn't that far. The question shifts from "how do I rank on Google" to "how do I become the default choice for agents making decisions I'll never see."

We didn't optimize for any of this. It just happened. But I'm paying attention now.

## A second data point: this site

Ten months later, I looked at a different place: Google clicks to this blog. Search Console can now [separate the clicks](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) that come from Google's AI features, which are AI Overviews and AI Mode.

| Month in 2026 | Search clicks | From AI features | Share |
|---|---|---|---|
| September | 43 | 2 | 5% |
| October | 46 | 5 | 11% |
| November | 55 | 13 | 24% |
| December 1 to 22 | 55 | 16 | 29% |

These are small numbers from a personal blog, so do not read much into one month. The direction is hard to miss, though. The total barely moved, and the AI share went from almost nothing to more than a quarter.

It is also a different thing from the 40%. An AI Overview still shows a link, and a person still clicks it. A signup that starts with "ChatGPT told me to use you" never touches a results page.

## How to measure AI discovery

No single tool sees all of it. Use three, because each one is blind to something:

| Method | What it catches | What it misses |
|---|---|---|
| Ask at signup: "How did you find us?" | Recommendations from ChatGPT, Claude, and Perplexity | People who skip the question |
| Search Console, filtered to AI features | Clicks from AI Overviews and AI Mode | Every AI tool that is not Google |
| Server logs | Coding agents that read your docs | The person who sent the agent |

Start with the question. It is one field, it costs nothing, and it is the only one of the three that tells you why a person came. Leave it as free text for the first month. The answers will show you which options belong in a list.

Server logs are the most surprising of the three. When I checked ours at Steel, [coding agents read the site far more than analytics reported](/brand-bids).

## Related on this site

- [Bidding on competitor names when buyers ask agents](/brand-bids): what ads are worth when the buyer sends an agent.
- [The web isn't being replaced; it's being operated](/agent-web): why browsers for agents exist.
- [AgentProbe](/agentprobe): if an agent picks your tool, can it use it?
