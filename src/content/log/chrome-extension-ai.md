---
title: "How I Built a Chrome Extension with AI in Hours"
description: "Claude Code built FollowSaver and prepared the store submission. What it did, what I did, and what slows a review down."
tldr: "Used Claude Code to analyze Twitter's algorithm, build FollowSaver Chrome extension, and navigate Web Store submission. AI handled 95% of technical work—I provided direction and created assets. Approved in 24 hours. The barrier to shipping dropped from months to hours."
date: 2025-09-22
updated: 2026-12-25
tags: [AI, CHROME, TWITTER, SHIPPING]
draft: false
author: "Nikola Balić"
topics: [Chrome extension development, Twitter algorithm analysis, rapid prototyping, AI-assisted development, deployment]
entities: [FollowSaver, Chrome Web Store, Twitter, Claude Code]
answers_questions:
  - How fast can you build and publish a Chrome extension with AI?
  - What does the AI-assisted Chrome extension development workflow look like?
  - How do you analyze and leverage platform algorithms for product development?
---

You can build a Chrome extension with AI in a few hours, even if you have never written one. Claude Code wrote mine and prepared the store paperwork. The review took less than a day.

Two years earlier, I wouldn't have dreamed of publishing a Chrome extension.

Today, [FollowSaver](https://chromewebstore.google.com/detail/followsaver/afagodpjbincnkhpcgjfbbmififoahch) sits in the Chrome Web Store, free and Apache 2.0 licensed. It was approved in under 24 hours.

The only manual work I did was the screenshots and an icon.

## The algorithm insight

It started with [analyzing Twitter's recommendation algorithm](https://nibzard.github.io/twitter-algorithm-tufte). Claude Code and I dissected the two-stage ranking system, engagement hierarchies, and network effects.

![Twitter Algorithm Analysis - Visual breakdown of the recommendation engine](/images/20250922_x-algo-guide.png)

Twitter prioritizes "two-hop" connections, friends of friends. Your network's network matters more than random follows, but most people follow randomly. So we built a tool that helps you analyze following vs. followers.

X rewrote the algorithm in January 2026. I had agents analyze the new code: [X's Grok-powered algorithm: the January 2026 rewrite](/x-grok-algorithm).

## The Chrome Web Store transformation

Claude built the extension and guided the entire submission process: privacy policies, manifest requirements, store optimization, compliance documentation. I would have spent weeks learning all that.

![FollowSaver in the Chrome Web Store - Approved in 24 hours](/images/20250922_chrome-store.png)

Submission to approval: 24 hours.

Do not plan on 24 hours. Google says that most reviews finish [within a few days, and some take a few weeks](https://developer.chrome.com/docs/webstore/review-process). It also names what makes a review slower:

- a new developer or a new extension
- access to every site, for example `<all_urls>`
- sensitive permissions
- a lot of code, or code that is hard to read
- large changes in an update

So ask your agent for the smallest set of permissions that works, and ask it to justify each one. You need those answers for the store form anyway.

## What really happened

AI gave me capabilities that used to require specialized knowledge.

Traditional development path:
- Learn Chrome APIs and manifest syntax
- Master Web Store policies and requirements
- Write legal compliance documentation
- Create distribution infrastructure

AI-assisted path:
- Describe the problem clearly
- Provide UX direction and feedback
- Create visual assets
- Submit and ship

What remains is product sense and execution.

## The extension philosophy

FollowSaver is:

- Local-first: your data never leaves your browser
- ToS-compliant: works within Twitter's guidelines
- Actionable: shows exactly who to follow/unfollow for algorithmic advantage
- Zero friction: one-click CSV export for analysis

## One year later

FollowSaver is still in the store. In December 2026, the listing shows version 1.2, last updated in November 2025, with 43 users and one rating.

AI took the build from weeks to hours. It did nothing for distribution. A shipped extension and a used extension are two different projects, and only the first one got easier.

## The meta-lesson

Five years ago, Chrome extension development meant learning APIs, policies, and infrastructure.

Today, it means having a clear problem, good judgment about solutions, and an understanding of what users actually need.

## For aspiring developers

If you want to ship your own extension:

1. Find a real problem you personally experience
2. Use AI for implementation while maintaining control over experience
3. Keep it simple: solve one thing really well
4. Go local-first: privacy builds trust
5. Let AI handle compliance: policies, forms, technical requirements

## The future of development

AI didn't replace developer skills. It amplified developer taste.

Technical implementation is becoming a commodity, while product intuition and user empathy are becoming scarce. When anyone can ship software in hours instead of months, the question is whether you should build it at all.

---

*Try [FollowSaver](https://chromewebstore.google.com/detail/followsaver/afagodpjbincnkhpcgjfbbmififoahch) or explore the [Twitter algorithm analysis](https://nibzard.github.io/twitter-algorithm-tufte) that inspired it.*

## Related on this site

- [X's Grok-powered algorithm](/x-grok-algorithm): the newer version of the ranking system that started this project.
- [From Bash script to AI-native Go CLI](/bash-script-to-ai-native-go-cli): another tool that went from idea to release in one session.
