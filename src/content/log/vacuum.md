---
title: "Why Senior Engineers Overlook Small AI Wins"
description: "Experienced engineers dismiss small AI features as toys. Three small ones that shipped, and how to find yours."
tldr: "Senior engineers often dismiss small AI coding power-ups (like smarter autocomplete or better error messages), not realizing these tweaks can totally change how users feel about a product."
date: 2025-05-26
updated: 2026-12-25
tags: [HUMAN, OPINION]
draft: false
author: "Nikola Balić"
topics:
  - AI development tools
  - developer productivity
  - user experience design
  - AI-native workflows
  - product innovation
entities:
  - Thorsten Ball
  - Zed
  - React
answers_questions:
  - Why do experienced developers overlook the impact of small AI improvements?
  - How does hands-on AI experience change product development intuition?
  - What makes developers become AI-native in their workflow?
---

<blockquote class="featured-quote primary">
    Senior engineers have to talk themselves into coding some things… but with AI, I just start writing a wishlist in the text box and send it off.
    <cite><a href="https://www.youtube.com/watch?v=5-LPfATZjyM&t=81s">Thorsten Ball</a></cite>
</blockquote>

The most experienced developers, the ones who've built systems from scratch and shipped products that millions use, are often the most skeptical about AI coding tools.

I call it the AI blind spot: a gap in perception between what senior engineers see as valuable and what actually transforms user experiences.

The main reason is that they aren't using enough AI themselves.

When you don't use AI daily, you miss the subtle ways it transforms the way we think.

Without these experiences, AI features seem like toys, nice-to-haves that junior developers might enjoy but that "real" engineers don't need.

![We’ve all agreed — no magical helpers unless they pass the Turing Test, solve NP-complete problems, and do our taxes.](/images/20250526_vacuum-comic.jpeg)

When you become **AI-native** in your own workflow, you start seeing opportunities everywhere.

Developers who use AI in their own workflow often find ways to extend the same benefits to their end users. An internal productivity tool turns into inspiration for user-facing features.

Senior engineers who haven't integrated AI into their daily practice can't imagine its impact on users. They judge AI features by the traditional metrics, like performance, scalability, and maintainability. They don't ask how the experience changes for the user.

Using AI firsthand changes how you imagine its applications. Those who keep their distance see it as incremental improvement to existing features.

<blockquote class="featured-quote secondary">
    Then everything else looks like a black and white movie… It's hard to explain to people what you saw.
    <cite><a href="https://www.youtube.com/watch?v=5-LPfATZjyM&t=1604s">Thorsten Ball</a></cite>
</blockquote>

In contrast, developers who regularly work with AI tools can more readily imagine applying similar intelligence throughout their applications. That gap in experience explains the two views: AI as a minor optimization, or AI as a way to rethink core user interactions.

The most successful products of the next decade won't be the ones with the most sophisticated AI. They'll be built by developers who use AI every day and know how small AI improvements add up.

Senior engineers need to become power users of AI tools not just to code faster, but to develop the intuition for where AI can transform their products.

## Three small wins that shipped

None of these would survive a "is this real AI?" argument in a design review. All three remove a moment of friction that people had stopped noticing.

- **Files in a useful order.** Amp's review pane [puts the files that explain a change first](https://ampcode.com/news/first-things-first-faster), not the ones that start with A. No code is generated. The review just starts in the right place.
- **A recap when you come back.** Claude Code shows a short [session recap](https://code.claude.com/docs/en/interactive-mode#session-recap), capped at 400 characters. It answers "where was I?"
- **Threads that name themselves.** Amp uses [small models for supporting jobs](https://ampcode.com/docs/models-and-subagents), such as naming a thread. Nobody buys a product for that. Everybody notices a list of twenty items called "Untitled".

They have the same shape: a small model, one narrow job, and an easy way to ignore the result. If the file order is wrong, you scroll. That is why they are safe to ship, and it is also why a senior engineer looks at them and sees nothing.

## How to find the small wins in your product

Look for places where a user does one of these:

1. **Reads everything to find one thing.** Order it or summarize it.
2. **Names or labels something by hand.** Suggest a name that they can change.
3. **Copies text from one screen to another.** Fill it in.
4. **Comes back after a break.** Tell them where they stopped.
5. **Gets an error and leaves for a search engine.** Explain the error where it happened.

Pick one that a wrong answer does not hurt. Ship it to yourself first, and use it for a week. If you turn it off, you have your answer.

## How to break through the AI blind spot

- Try building something end-to-end with an agent.
- Let it fail, then redirect.
- Work on your own repo, with real bugs.
- Don't treat it like Stack Overflow. Treat it like an intern.

Once AI has improved your own workflow, you won't underestimate what it can do for your users.

## Related on this site

- [What Sourcegraph learned building AI agents](/ampcode): more from Thorsten Ball and the Amp team.
- [What makes a great coding agent](/great-coding-agent): the principles behind the tools that you keep.
