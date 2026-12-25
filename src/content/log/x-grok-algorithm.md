---
title: "X's Grok-Powered Algorithm: The January 2026 Rewrite"
description: "How X ranks the For You feed: the Grok-based pipeline, the published action weights, and what they mean for your posts."
date: 2026-01-20
updated: 2026-12-24
tags: [X, TWITTER, ALGORITHM, GROK, GROWTH, REVERSE-ENGINEERING]
draft: false
author: "Nikola Balić"
topics: [Grok algorithm, X recommendation system, transformer architecture, reverse engineering, open-source analysis]
entities: [Grok, xAI, twitter-algorithm-tufte]
answers_questions:
  - What changed in X's January 2026 algorithm?
  - How does Grok power X's recommendations?
  - What does the open-sourced code analysis reveal?
  - What are the ranking weights in the X algorithm?
---

X's recommendation algorithm got a significant rewrite. The core system now uses Grok's transformer architecture instead of the previous ML pipeline.

<blockquote class="featured-quote primary">
The in-network posts, out-of-network ML retrieval, and two-stage ranking system have been rearchitected around Grok's transformer model.
</blockquote>

Elon open-sourced the code last week, called it "dumb," and admitted the algorithm has been flooding feeds with irrelevant junk. Which is exactly why I updated my playbook.

I used Claude Code AI agents to analyze the newly open-sourced code and compare it with the previous algorithm. The agents worked through the implementation directly and updated the guide to reflect what's actually happening under the hood.

<blockquote class="featured-quote secondary">
Full disclosure: This analysis and report was generated entirely by Claude Code CLI AI agents. I'm just publishing what they produced.
</blockquote>

The engagement signal hierarchy has changed. The ranking logic is different. Even the ad recommendation system is now Grok-powered.

**The updated X Algorithm Playbook** (https://nibzard.github.io/twitter-algorithm-tufte/) now covers:

- Grok's transformer architecture replacing traditional ML
- How the new in-network vs out-of-network retrieval works
- Updated engagement signal weights
- Why niche posts are getting buried under low-quality recommendations
- What creators can actually do about it

Same Edward Tufte design, with ET Book typography, sidenotes, and a print-first layout, but with completely fresh content based on the January 2026 release.

Technical documentation should show you what's real, not what marketing claims.

## Update, December 2026: X published the weights

The January release showed the shape of the system. Since then, X has kept updating [the repository](https://github.com/xai-org/x-algorithm). The [August 13 release](https://github.com/xai-org/x-algorithm#august-13th-2026) added the part most people asked for: the numbers that turn predictions into a score.

*This section comes from an AI agent that read the repository at commit [`303c941a`](https://github.com/xai-org/x-algorithm/tree/303c941a) on December 24, 2026.*

### How a post reaches the For You feed

1. **Find candidates.** Thunder returns recent posts from accounts you follow. Phoenix retrieval, SimClusters, and a list of popular posts supply the rest.
2. **Filter.** Duplicates, posts older than 48 hours, posts you have seen, and muted or blocked accounts drop out.
3. **Predict.** The Phoenix transformer estimates how likely *you* are to take each action on each post.
4. **Score.** Each prediction is multiplied by a weight, and the results are added up.
5. **Adjust.** Repeat posts from one author lose score. So do posts from accounts you don't follow.
6. **Check visibility.** A separate system decides if the post can be shown at all.

### The published weights

These are selected default values from [`vm-ranker/params.rs`](https://github.com/xai-org/x-algorithm/blob/303c941a/vm-ranker/params.rs):

| Predicted action | Weight |
|---|---|
| Share by copying the link | 20.0 |
| Quote | 7.0 |
| Reply | 5.0 |
| Share by direct message | 5.0 |
| Follow the author | 4.0 |
| Share | 2.118 |
| Repost | 1.0 |
| Like | 0.708 |
| Click on the post | 0.274 |
| Open a link | 0.2 |
| Block the author | -31.2 |
| Mute the author | -58.8 |
| Not interested | -61.8 |
| Report | -234.0 |

Don't read this as a price list. The weights multiply the *predicted probability* of an action, not the number of times it happened. X makes the point itself: a report does not cancel 468 likes. Reports are more than 1,000 times rarer than likes, so they need a large weight to matter at all.

### What it means for your posts

- **Write something worth sending to one person.** Copying the link has the highest weight in this table, far above a like.
- **Start conversations.** A predicted reply or quote carries more weight than a predicted repost.
- **Space out your posts.** Each extra post in the same feed is multiplied by a decaying factor. The default decay is 0.5, with a floor of 0.25.
- **Expect a discount outside your followers.** The default factor for accounts that the viewer doesn't follow is 0.75.
- **Don't bait.** "Not interested" and mute predictions pull a score down hard.

The defaults can change, and X can run experiments with other values. Check the file before you build a strategy on a decimal.

**GitHub:** https://github.com/nibzard/twitter-algorithm-tufte

## Related on this site

- [From Twitter analysis to Chrome extension in hours](/chrome-extension-ai): what came out of the first analysis of the algorithm.
