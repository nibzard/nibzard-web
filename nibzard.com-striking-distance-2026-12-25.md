# nibzard.com: queries at positions 8 to 20, 2026-12-25

This report extends `nibzard.com-seo-audit-2026-12-24.md`.

- **Search Console:** `sc-domain:nibzard.com`, web search, all countries, 2026-09-23 to 2026-12-21.
- **DataForSEO:** United States, English, desktop, top 20 results. Volume is the 12-month average of Google Ads. KD is keyword difficulty from 0 to 100.
- **Cost:** $0.76. The balance is $45.12.

## Result

The visible queries at positions 8 to 20 are too small to be a plan. They are 105 query and page pairs with 476 impressions in 90 days. Google hides most queries. The larger opportunity is in related terms, where the pages do not match what people search for.

The site is in the top 20 for 5 of the 40 checked keywords. For 1 of the 5, only the GitHub repository ranks. All 40 results have an AI Overview, so treat volume as a ceiling and not as a click forecast.

## Priorities

| # | Page | Target | Volume | KD | Live rank | Action |
|---|---|---|---|---|---|---|
| 1 | `/claude-dual-provider` | claude code multiple accounts | 140 | 2 | Not in top 20 | Add the missing answer |
| 1 | `/claude-dual-provider` | claude code switch account | 90 | 9 | Not in top 20 | Same section |
| 2 | `/claude-code` | claude code cheat sheet | 590 | 3 | Not in top 20 | Add a compact table |
| 2 | `/claude-code` | claude code commands cheat sheet | 110 | 21 | Not in top 20 | Same table |
| 3 | `/ssh-tunnel-cloudflare` | claude code on phone | 480 | 23 | Not in top 20 | Update for Remote Control |
| 3 | `/ssh-tunnel-cloudflare` | claude code from phone | 320 | 20 | Not in top 20 | Same update |
| 4 | New post | qwen4 27b | 2,400 (14,800 in November) | Not checked | Not checked | Test the model, then publish |

### 1. `/claude-dual-provider`: the title promises an answer that the post does not give

The title is "Claude Code with Multiple Accounts on One Machine". The post explains one Claude login plus z.ai. Searchers want two Claude logins. The AI Overview answers with one `CLAUDE_CONFIG_DIR` for each account. The post mentions that variable only to unset it.

The post has 410 impressions, 3 clicks, and position 12.6 in 90 days. Reddit, a GitHub gist, and small blogs hold the top results. Demand rose from 40 in December 2025 to 210 in November 2026.

Add a section near the top: "Use two Claude accounts with `CLAUDE_CONFIG_DIR`". Test the commands on a real machine first.

### 2. `/claude-code`: the update is live, but the quick reference is missing

The December update went live on 2026-12-25. Add a compact table of commands and shortcuts near the top. "Claude code cheat sheet" peaked at 1,600 in March 2026 and is at 320 now. The Claude Help Center ranks 1, so expect a position in the middle of page 1 at best. Keep the title, because the Boris Cherny queries bring most of the visible impressions.

### 3. `/ssh-tunnel-cloudflare`: the post is out of date

The post is from July 2025. The Claude app and Remote Control now cover the common case, and the official docs hold positions 1 and 2. The post does not mention Remote Control.

Add a short comparison: when to use Remote Control, and when to use your own VM with a tunnel. The Proxmox and LXC terms fit the post better, but they have only 10 to 20 searches per month.

### 4. New post: Qwen4 27B on a Mac

Demand for "qwen4" rose from 2,400 in September to 40,500 in November 2026. "Qwen4 27b" rose from 2,900 in August to 14,800 in November. The site covers only the 35B model.

`/qwen4-pi` shows that a hands-on post works: 17 clicks and 868 impressions in 2 weeks. It also shows the limit. 623 of the impressions fell on 2 days. The post is not in the live top 20 for "splash qwen4", "qwen4 35b a3b", "qwen4 mac", or "run qwen4 locally".

Measure Qwen4 27B on the same Mac and compare it with the 35B model. Publish only real measurements. The demand is new and can fall fast, so this item is urgent or not worth it.

## Do not spend time on these

- **berghain simulator** (1,000 searches): people want a browser game. An H2 in the article does not satisfy that. This replaces the advice of 2026-12-24. A small playable simulator could.
- **looper ai** (2,900): the results are other companies with a similar name.
- **agents.md** (3,600, KD 38): the official site and the vendor docs hold the top. `/dotfiles` argues against `.md` files, so it does not match the intent.
- **GLM setup terms:** "glm claude code" fell from 590 in January to 40 in November 2026. The z.ai docs hold positions 1 and 2. Leave `/claude-zhipu` and `/claude-glm` as they are.
- **qwen4** as a single word: model hubs hold the top. Use the narrower "qwen4 27b".
- **llm cost calculator** (70) and **glm cli install** (10): the demand is too low.

## Limits

- Volume is an average. Demand for most Claude Code terms peaked in March 2026 and is lower now.
- Live ranks are one desktop measurement in the US. Search Console positions are averages for all countries.
- Google wrapped the result links in this run. The ranks come from breadcrumbs and site names.

## State on 2026-12-25

These posts are updated in the working tree. They are not committed and not live:

- Guides: `/claude-dual-provider`, `/ssh-tunnel-cloudflare`, `/claude-code`, `/agentic-handbook`, `/ampcode`
- Posts that Google does not index: `/ai-bottleneck`, `/agentprobe`, `/chrome-extension-ai`, `/startup-moat`, `/ai-discovery`, `/bash-script-to-ai-native-go-cli`, `/orchestrated-mind`, `/vacuum`

After the deployment, request indexing for the 8 posts in the second group and for `/x-grok-algorithm`. Measure again between 2027-01-22 and 2027-02-05. Compare with `.seo/gsc-snapshots/2026-12-24/`.
