# nibzard.com SEO audit: 2026-12-24

Audit of `https://www.nibzard.com` with DataForSEO, Google Search Console, and free checks.

**Market:** United States (US), English, desktop (location code 2840, language code `en`). The DataForSEO data uses this market. The Search Console data covers all countries and devices.
**Date of all data:** 2026-12-24. Search Console data ends on 2026-12-21, because Google publishes its data with a delay of 2 to 3 days.

**State at the end of 2026-12-24:** Niko submitted `https://www.nibzard.com/sitemap-index.xml` in Search Console. The fixes that need only the repository are committed on `main` and are live. A redirect rule at Cloudflare makes `http://nibzard.com` 1 hop. The findings below describe the site before these changes. The section "Changes in the repository on 2026-12-24" lists the changes.

SEO means search engine optimization. A SERP is a search engine results page. CTR is the click-through rate. CPC is the cost per click in ads. KD is keyword difficulty on a scale of 0 to 100. An AI Overview is the generated answer that Google shows at the top of a SERP. The AI features of Google Search are AI Overviews and AI Mode. Search Console reports them together.

## Summary

- **Search clicks fell 68% since spring 2026.** The site had 32.6 clicks and 3,740 impressions per week from 2026-02-13 to 2026-05-12. It had 10.5 clicks and 595 impressions per week from 2026-09-21 to 2026-11-15. 4 pages cause 80% of the loss of impressions.
- **Google does not index 22 of the 92 public posts.** `/x-grok-algorithm` is one of them. It had 2,476 impressions in spring 2026.
- **Each post has 2 URLs, and Google indexes both forms.** 10 posts are indexed only at the form with a slash. Google showed `/claude-zhipu` in one form, then in the other form, then in the first form again in 2026.
- **`/claude-code` brings 39% of the clicks of the site.** Its CTR is 1.8% in the normal results and 4.0% in the AI features. 22 of its 65 clicks come from the AI features.
- **An AI Overview appears on 23 of the 24 checked SERPs.** Clicks from the AI features grew from 5 in October to 15 in the first 21 days of December.
- **56% of the sitemap is thin tag pages.** Search Console lists only `sitemap-0.xml`. It does not list `sitemap-articles.xml`, the file with all 92 posts.
- **Half of the post titles are too long.**
- **The first pillar must be multi-agent orchestration.** Demand for "claude code skills" is 91% lower than its March 2026 peak.
- **Authority is low.** DataForSEO rank is 37. The site has 233 referring domains, and none has a rank above 28.

## What I checked

| Area | Method | Scope | Cost |
|---|---|---|---|
| Search performance | Search Console API, about 60 queries | 2025-08-24 to 2026-12-21, web search, all countries and devices | Free |
| Index status | Search Console URL Inspection | 184 URLs of posts (92 posts in 2 forms) and 26 other URLs | Free |
| Sitemaps in Search Console | Search Console API `sitemaps.list` | 1 property | Free |
| Internal links | Own script on the HTML of 9 pages | Homepage, `/log/`, `/tags/`, `/projects/`, `/about/`, `/now/`, `/thoughts/`, `/ideas/`, `/images/` | Free |
| Keyword footprint | DataForSEO Labs `domain_rank_overview`, `ranked_keywords` | US, English | $0.025080 |
| Backlinks | `backlinks/summary`, `backlinks/referring_domains` | `nibzard.com` with subdomains, top 50 domains | $0.049836 |
| Broken pages | `backlinks/backlinks` with the filter `is_broken`, 2 requests after the audit | `nibzard.com` with subdomains | $0.048000 |
| Links of the build | Own script on the 265 pages of the build, after the changes | 9,510 internal links | Free |
| Keyword demand | Labs `keyword_suggestions` for 5 seeds, Google Ads `search_volume` for 177 keywords | US, English, 12 months | $0.174840 |
| Live ranks | `serp/google/organic/live/advanced` for 24 keywords | US, English, desktop | $0.114000 |
| On-page crawl | `on_page/task_post`, 300 pages | All 238 sitemap URLs and 62 more URLs | $0.045000 |
| Head tags | Own script on the 238 sitemap URLs | Title, description, canonical, H1, robots, word count | Free |
| Redirects and status codes | `curl` on 243 URLs from the Search Console snapshot, the slash form of the 92 posts, and 20 more URLs | | Free |
| Balance, price list, crawl results | `appendix/user_data`, OnPage result endpoints | | Free |

## Findings ranked by impact

### 1. Search clicks fell 68% since spring 2026, and 4 pages cause 80% of the fall

Site totals from Search Console:

| Window | Clicks | Impressions | CTR | Position |
|---|---|---|---|---|
| 2025-09-23 to 2025-12-21 | 179 | 13,616 | 1.3% | 8.3 |
| 2026-02-13 to 2026-05-12 (spring) | 415 | 47,548 | 0.9% | 7.4 |
| 2026-09-21 to 2026-11-15 (8 weeks) | 84 | 4,759 | 1.8% | Not pulled |
| 2026-09-23 to 2026-12-21 (last 90 days) | 165 | 10,412 | 1.6% | 9.3 |

- Spring had 32.6 clicks and 3,740 impressions per week. The 8 weeks from 2026-09-21 to 2026-11-15 had 10.5 clicks and 595 impressions per week. Clicks fell 68% and impressions fell 84%.
- The last 90 days include 4 stronger weeks after 2026-11-16. Without these weeks, the numbers are lower.
- Year over year, the same 90 days show 24% fewer impressions and 8% fewer clicks.

Clicks and impressions by month:

| Month | Clicks | Impressions | Month | Clicks | Impressions |
|---|---|---|---|---|---|
| 2025-09 | 178 | 5,407 | 2026-07 | 65 | 4,628 |
| 2025-10 | 66 | 3,320 | 2026-08 | 51 | 3,889 |
| 2025-11 | 67 | 6,306 | 2026-09 | 43 | 4,329 |
| 2025-12 | 43 | 4,803 | 2026-10 | 46 | 2,497 |
| 2026-01 | 209 | 23,372 | 2026-11 | 55 | 3,903 |
| 2026-02 | 159 | 16,498 | 2026-12 (to 12-21) | 51 | 3,208 |
| 2026-03 | 177 | 18,912 | | | |
| 2026-04 | 102 | 13,950 | | | |
| 2026-05 | 90 | 11,201 | | | |
| 2026-06 | 45 | 9,228 | | | |

- Impressions per week were 760 to 1,306 from July to 2026-09-20. They were 526 to 753 in the 8 weeks from 2026-09-21 to 2026-11-15.
- They rose to 1,034 to 1,530 in the 4 weeks from 2026-11-16. The launch of `/qwen4-pi` caused most of the rise. 623 of its impressions fell on 2026-12-09 and 2026-12-10.
- The week of 2026-12-14 fell to 672 impressions. December 2025 shows the same fall before the holidays: from 1,444 impressions per week to 865.

The pages with the most impressions. Each cell shows clicks, impressions, and position:

| Page | 2025-09-23 to 2025-12-21 | Spring 2026 | Last 90 days |
|---|---|---|---|
| `/claude-code` | No data | 127 / 9,466 / 7.5 | 65 / 2,915 / 7.3 |
| `/claude-zhipu` | 24 / 3,706 / 7.7 | 47 / 13,425 / 6.9 | 6 / 973 / 12.5 |
| `/ssh-tunnel-cloudflare` | 32 / 3,238 / 8.4 | 39 / 6,789 / 8.5 | 5 / 561 / 9.8 |
| `/agentic-handbook` | Not published | 103 / 4,885 / 6.5 | 9 / 295 / 11.1 |
| `/x-grok-algorithm` | Not published | 2 / 2,476 / 7.0 | No data |
| `/berghain` | 51 / 2,540 / 8.7 | 13 / 2,232 / 7.9 | 1 / 399 / 12.6 |
| `/dotfiles` | 17 / 816 / 8.1 | 22 / 1,522 / 10.8 | 14 / 611 / 13.0 |
| `/qwen4-pi` | Not published | Not published | 17 / 868 / 7.0 |
| `/about` | 0 / 37 / 2.9 | 7 / 368 / 4.7 | 16 / 984 / 5.7 |
| `/cv` | 0 / 19 / 5.1 | No data | 6 / 283 / 6.6 |

- `/claude-code`, `/claude-zhipu`, `/ssh-tunnel-cloudflare`, and `/agentic-handbook` lost 29,821 impressions and 231 clicks. That is 80% of the impressions and 92% of the clicks that the site lost.
- `/x-grok-algorithm` (2,476 to 0), `/berghain` (2,232 to 399), `/looper-article` (1,318 to 225), and `/ampcode` (1,190 to 262) also lost.

Causes. The data shows facts. It cannot prove a cause.

1. **Fewer people search for the Zhipu topic.** The query "zhipu claude code" fell from 200 impressions in spring to 3 today. "zhipu api" fell from 84 to 2. "zhipu claude" fell from 72 to 0.
2. **Positions fell.** `/claude-zhipu` fell from position 6.9 to 12.5. `/agentic-handbook` fell from 6.5 to 11.1. `/berghain` fell from 7.9 to 12.6.
3. **Google removed pages from the index.** `/x-grok-algorithm` had 2,476 impressions in spring and none today. Finding 3 lists 21 more posts without index.
4. **The cause for `/claude-code` is not visible.** Its main visible query still brings 557 impressions. The CTR on this query is 1.6%.

- The publishing rate fell at the same time. The frontmatter dates show 10, 10, and 9 public posts in January, February, and March 2026. They show 2 posts in each month from April to July, and 0 in August. This is a correlation.
- The launch of `/qwen4-pi` on 2026-12-08 shows the pattern: a new post on a new tool brings 868 impressions and 17 clicks in 2 weeks.
- `/about` grew from 7 to 16 clicks. `/cv` grew to 6 clicks. `/claude-dual-provider` has 414 impressions.

Impact: the May plan estimates 1,500 more clicks per quarter when 12 pages reach positions 1 to 3. The same method on the last 90 days gives about 180 clicks per quarter. The impressions of these 12 pages fell.

### 2. Each post has 2 URLs, and Google indexes both forms

The canonical URL is the address that a page declares as its only valid address.

- `https://www.nibzard.com/claude-code` and `https://www.nibzard.com/claude-code/` both return status 200. The first page declares `/claude-code` as canonical. The second page declares `/claude-code/` as canonical.
- I confirmed this on all 92 public posts, and on `/now` and `/search`.
- Cause: `src/layouts/BaseLayout.astro:39` builds the canonical from `Astro.url.pathname`. The site runs with `output: 'server'` in `astro.config.mjs`, so the pathname is the URL that the visitor requested. `trailingSlash` is not set.
- Static pages are not affected. Both forms of `/about` declare `/about/` as canonical.

Google shows posts at both forms:

| Window | Form with a slash | Form without a slash | Share of the form with a slash |
|---|---|---|---|
| Spring 2026 | 89 clicks / 19,527 impressions | 293 clicks / 28,821 impressions | 40% |
| 2026-06-25 to 2026-09-22 | 5 / 1,640 | 131 / 11,581 | 12% |
| Last 90 days | 5 / 1,358 | 134 / 7,959 | 15% |
| Last 28 days | 1 / 523 | 58 / 3,458 | 13% |

URL Inspection on 2026-12-24, on 184 URLs:

- 60 posts are indexed only at the form without a slash.
- 10 posts are indexed only at the form with a slash: `/agent-web`, `/ai-coding-agents`, `/berghain`, `/claude-zhipu`, `/fre-production`, `/meat-moat`, `/mention-engineering`, `/oracles`, `/shower-to-production`, and `/trust`.
- 22 posts are not indexed at either form. Finding 3 lists them.

Google changed the form of `/claude-zhipu` 2 times:

- Until the week of 2026-05-11, Google showed `/claude-zhipu/`. It had 347 to 1,328 impressions per week at positions 6.5 to 7.9.
- From the week of 2026-05-18 to the week of 2026-10-12, Google showed the form without a slash. It had 1,213 and 1,161 impressions per week in the weeks of 2026-06-15 and 2026-06-22, at positions 10.3 and 11.0.
- From the week of 2026-10-19, Google shows the form with a slash again. It has 53 to 124 impressions per week.

- The DataForSEO Labs database also uses the form with a slash for `/berghain/` and `/ai-coding-agents/`.
- The crawl found 4 pairs with the same title and description: `/ai-research`, `/berghain`, `/now`, and `/search`.
- Google indexes `/cv` at `/cv`. The page declares `/cv/` as canonical.

Impact: links and ranking signals for one post can split over 2 URLs. When Google changes the form, the rank of the post moves. `/claude-zhipu` had position 6.9 in spring and has position 12.5 today.

Fix: keep the form without a slash for posts, and return a 308 redirect from the form with a slash. The sitemap uses the form without a slash, and 60 of the 70 indexed posts use it.

State on 2026-12-24: done and live. `src/middleware.ts` returns the 308 redirect for each page that renders on demand, with its query string. The form with a slash then returns no page, so it no longer declares a different canonical URL. `tests/redirects.test.mjs` checks the redirects on a running site. Expect a movement of rank for `/berghain` and `/claude-zhipu` for 2 to 4 weeks after the deployment of the same day.

### 3. Google does not index 22 of the 92 public posts

| Status in URL Inspection | Posts |
|---|---|
| Indexed only at the form without a slash | 60 |
| Indexed only at the form with a slash | 10 |
| Google crawled the page and did not index it | 15 |
| Google does not know the URL | 7 |

- 5 of the 22 posts had more than 100 impressions in spring 2026: `/x-grok-algorithm` (2,476), `/ai-bottleneck` (263), `/agentprobe` (201), `/chrome-extension-ai` (143), and `/startup-moat` (132). Google removed pages that had traffic.
- The other 17 posts are `/20yr-tech-cycle`, `/agent-identity`, `/ai-discovery`, `/ai-research`, `/anti-playbook-ai-dev-tools-growth-strategy`, `/architecture`, `/bash-script-to-ai-native-go-cli`, `/blink`, `/bubble-long-game`, `/bun-acquisition`, `/great-coding-agent`, `/nudges`, `/orchestrated-mind`, `/outcome-liability`, `/transformer-orchestration`, `/vacuum`, and `/wrappers`.
- All 22 posts return status 200. `sitemap-articles.xml` lists them. `/log/` links to them. The crawl found no `noindex` tag on the site.
- 6 of the 22 posts have fewer than 750 words: `/x-grok-algorithm` (507), `/ai-discovery` (519), `/bash-script-to-ai-native-go-cli` (522), `/orchestrated-mind` (633), `/vacuum` (700), and `/chrome-extension-ai` (707).
- The cause is not visible in the data. The data shows 2 facts: the homepage links to only 3 posts, and Search Console does not have the sitemap file with the posts.

Impact: 24% of the content gets no search traffic. The 22 posts had 3,811 impressions in spring 2026. They have 45 impressions in the last 90 days.

Fix:

1. Update each post: title, description, the first 100 words, and one new section.
2. Request indexing in Search Console after each update. The service account has a read-only scope, so this step needs the browser.
3. Merge the 6 short posts into a stronger post, or expand them.
4. Add links to these posts from `/claude-code`, `/dotfiles`, and `/claude-zhipu`, the posts with the most impressions.
5. Submit the sitemap index in Search Console. Finding 6 gives the details.

State on 2026-12-24:

- Step 4 is done in the repository. Each of the 22 posts has at least one link from the body of another public post. 8 of the 22 posts have only 1 such link.
- Step 5 is done. Niko submitted the sitemap index in Search Console. The new sitemap files are live since 2026-12-24.
- Steps 1 to 3 are open. They change the posts, so they need Niko. Step 2 also needs the browser.

### 4. The old top pages lost positions, and the AI features change who gets the click

| Query | Page | Spring 2026 position | Last 90 days | Live rank, US desktop |
|---|---|---|---|---|
| zhipu claude code | `/claude-zhipu` | 4.8 | 6.7 | 7 |
| mastering claude code in 30 minutes boris cherny | `/claude-code` | 4.6 | 5.3 | 8 |
| agentic ai handbook | `/agentic-handbook` | 5.5 | 7.2 | 8 |
| claude code pound sign | `/claude-code` | 5.0 | Not in the data | 9 |
| zhipu cli | `/claude-zhipu` | 3.4 | 3.2 | 4 |
| berghain challenge | `/berghain` | 5.1 | 9.7 | 4 |
| looper ai | `/looper-article` | 10.2 | 16.1 | Not in the top 20 |
| claude code lxc | | 7.8 | 9.0 | Not in the top 10 |
| claude code in vm | | 10.2 | Not in the data | Not in the top 10 |

- The Search Console position is an average over all devices and countries. The live rank is one measurement on desktop in the US. Read the direction, not the exact numbers.
- Search Console hides most queries. Its query rows show about 30% of the impressions in the last 90 days, and 11% in spring. Use page rows for pages, and the total row for the site.
- A page of `nibzard.com` is in the top 10 organic results for 8 of the 24 keywords.
- `/ssh-tunnel-cloudflare`, `/x-grok-algorithm`, and `/ampcode` are not in the top 20 for their main keywords today. In spring, these pages had an average position of 8.5, 7.0, and 9.5 over all queries.
- The site has no visible query rows for the pillar keywords of Finding 7 in the last 90 days.

The AI features of Google Search:

- An AI Overview appears on 23 of the 24 checked SERPs. In 22 of the 23, it starts at position 4 or above. No classic featured snippet appears on any of the 24 SERPs.
- The 23 AI Overviews have 216 references. YouTube has 35, GitHub has 14, and Microsoft Learn has 12.
- `nibzard.com` is cited in 1 AI Overview. The answer for "mastering claude code in 30 minutes boris cherny" lists `/claude-code` 5 times as a reference.
- The answers for "awesome agentic ai" and "ai agent patterns" cite the GitHub repository `nibzard/awesome-agentic-patterns`, not the site.
- Clicks from the AI features, from Search Console:

| Month | Clicks from the AI features | Impressions in the AI features | All clicks of the site | Share of clicks |
|---|---|---|---|---|
| 2026-09-23 to 2026-09-30 | 1 | 97 | 13 | 8% |
| 2026-10 | 5 | 395 | 46 | 11% |
| 2026-11 | 13 | 578 | 55 | 24% |
| 2026-12 (to 12-21) | 15 | 329 | 51 | 29% |

- In the last 90 days, the AI features brought 34 clicks and 1,399 impressions. That is 21% of the clicks and 13% of the impressions of the site.
- In the normal results, `/claude-code` gets 43 clicks on 2,368 impressions. Its CTR is 1.8%. In the AI features, it gets 22 clicks on 547 impressions. Its CTR is 4.0%.
- Desktop has 113 clicks and 6,949 impressions at position 7.6. Mobile has 52 clicks and 3,409 impressions at position 12.8.
- 27% of the impressions and 18% of the clicks come from the US. India brings 18 clicks, Croatia 12, Germany 7, and France 7.
- The CTR of the site grew from 0.9% in spring to 1.6% in the last 90 days.
- `/berghain` lost its query. In late 2025, "berghain challenge" brought 140 impressions at position 4.5 and 13 clicks. Today the page ranks 17 to 26 for "berghain sim", "berghain simulator", and "berghain simulation". Google indexes it only at `/berghain/`.
- Opportunity for `/berghain`: the page ranks 4 for "berghain challenge". Labs sees it at rank 28 for "berghain simulation", a query with 1,000 searches per month. The page is not in the live top 10 for this query.

Impact: a better position can bring fewer clicks than the May plan assumes, because an AI Overview appears on almost each SERP. I cannot quantify the loss with this data.

### 5. Half of the post titles are too long

- Before the change, the title template added " - Log - nibzard" to each post title. The suffix is 16 characters.
- 46 of the 92 public posts have a title longer than 60 characters. 13 have a title longer than 70 characters. The longest is 76 characters (`/bun-acquisition`, `/fre-production`).
- The title of `/claude-code` has 72 characters: "Mastering Claude Code: Boris Cherny's Guide & Cheatsheet - Log - nibzard".
- Rows with 0 clicks on a good position, from the last 90 days:
  - `/dotfiles`: "dotfiles[.]md" has 46 impressions at position 4.6.
  - `/qwen4-pi`: "qwen4 splash" has 46 impressions at position 7.0.
  - `/unified-skills`: "one-skill-to-rule-them-all" has 37 impressions at position 7.1.
  - `/agent-labs`: the page has 182 impressions at position 13.6.

Impact: Google cuts a long title in the SERP. The suffix sits at the end, so the cut removes the site name or part of the real title.

Fix: change the suffix to " - nibzard", or omit the suffix when the title is longer than 55 characters.

State on 2026-12-24: done and live. `src/utils/pageTitle.ts` adds " - nibzard" only when the full title has 60 characters or fewer. The part " - Log" is gone. All 130 sitemap URLs have a title of 60 characters or fewer on the live site.

### 6. 56% of the sitemap is thin tag pages, and Search Console lists 1 of the 2 sitemap files

- `sitemap-0.xml` lists 146 URLs. 133 of them are tag URLs: 132 tag pages (`/tags/<tag>/`) and the tag index `/tags/`. `sitemap-articles.xml` lists the 92 public posts. The sitemap has 238 URLs in total, and 133 (56%) are tag URLs.
- 128 of the 133 tag URLs have fewer than 300 words. The median is 82 words. Each tag page has an H1 "Entries tagged with: X" and a list of post titles.
- All 133 tag URLs are `index, follow`. Every tag with 1 or more posts gets a page (`src/pages/tags/[tag].astro`). 81 of the 132 tag pages list 1 post. 104 list fewer than 3 posts.
- Each of the 132 tag pages has a link on `/tags/`. An earlier version of this report said that 85 tag pages have no internal link. That was not correct.
- DataForSEO marks 132 tag pages as duplicate content. URL Inspection reports `/tags/ai/` as "Crawled - currently not indexed".
- Tag pages got 1,386 impressions and 1 click in spring 2026. They got 161 impressions and 0 clicks in the last 90 days, on 45 URLs.
- The sitemap also lists 4 utility pages: `/search/` (title "Search Results for "" | nibzard"), `/styles/` (the internal design system), `/unsubscribe/`, and `/supervision/`. None of the 4 has an internal link. `/search` got 193 impressions and 0 clicks in the last 90 days. Google does not know `/styles/`.

Search Console has only one sitemap file:

- `robots.txt` lists `https://www.nibzard.com/sitemap-index.xml`. This file lists `sitemap-0.xml` and `sitemap-articles.xml`.
- Search Console lists only `https://www.nibzard.com/sitemap-0.xml`. It was submitted on 2025-07-17. Google last downloaded it on 2025-10-01. Search Console reports 95 submitted URLs and 0 indexed URLs.
- Search Console does not list `sitemap-articles.xml`, the file with the 92 posts. Nobody submitted it. All 4 sitemap files return status 200.

Impact: more than half of the URLs that you send to Google are thin pages with near-identical content. On a site with 92 real posts, this lowers the average quality that Google sees. The file with the real content is not in Search Console.

Fix: exclude `/search`, `/styles`, `/unsubscribe`, and `/supervision` from the sitemap, and add `noindex, follow` to them. Exclude tag pages with fewer than 3 posts from the sitemap. To do this, extend the `filter` in the sitemap integration in `astro.config.mjs`. Then submit `https://www.nibzard.com/sitemap-index.xml` in Search Console.

State on 2026-12-24: done and live. The 4 utility pages have `noindex, follow` and are not in the sitemap. A new file, `sitemap-tags.xml`, lists the 28 tag pages with 3 or more posts. The sitemap has 130 URLs in 3 files. Niko submitted the sitemap index in Search Console. Search Console downloaded it after 4 minutes and read 238 URLs in the 2 old files, with 0 errors. It shows the 3 new files at its next download. Each tag page has a title and a description that describe its content now.

### 7. Pillar priority: orchestration first, skills third

US search volume from Google Ads, 12-month average, with the values for December 2025 and November 2026:

| Pillar | Keyword | Average | Dec 2025 | Nov 2026 | CPC | KD |
|---|---|---|---|---|---|---|
| Multi-agent orchestration | multi-agent orchestration | 1,000 | 390 | 1,600 | $26.22 | 42 |
| Agent loop architecture | agent loop | 1,300 | 390 | 1,900 | $9.89 | |
| Agent loop architecture | agentic loop | 880 | 170 | 1,000 | $17.58 | |
| Claude Code skills | claude code skills | 12,100 | 9,900 | 2,400 | $5.50 | 45 |
| AI agent design patterns | agentic design patterns | 1,900 | 4,400 | 390 | $8.68 | |

- "multi-agent orchestration" grows: 390 searches in December 2025, 1,600 in November 2026.
- "agent loop" and "agentic loop" also grow.
- "claude code skills" peaked in March 2026 at 27,100. November 2026 shows 2,400. This keyword still has the most searches of the four pillars, but the demand falls and the difficulty is the highest.
- "agentic design patterns" also fell 91% from December 2025.
- The traffic history of the site agrees with this order. Posts on a new tool bring traffic for a short time. The demand for a topic falls in a few months.

Related terms with lower difficulty:

| Keyword | Volume | KD | Intent |
|---|---|---|---|
| best claude code skills | 720 | 24 | Commercial |
| how to add skills to claude code | 720 | 26 | Informational |
| multi agent orchestration frameworks | 260 | 27 | Commercial |
| claude multi agent orchestration | 140 | 24 | Commercial |
| ai agent loop | 170 | 22 | Informational |
| what is multi agent orchestration | 90 | 20 | Informational |
| multi agent orchestration patterns | 40 | 30 | Informational |
| claude code plugins vs skills | 70 | 2 | Commercial |
| claude code skills marketplace | 880 | 45 | Commercial |

Large vendor sites and YouTube hold the top 3 results for each pillar keyword:

- "multi-agent orchestration": Claude Platform docs, Mastra, Mulesoft
- "multi-agent orchestration patterns": Microsoft Learn, YouTube, Confluent
- "claude code skills": claude.com, GitHub, YouTube
- "agent loop architecture": Oracle Blogs, JetBrains, LangChain

`nibzard.com` is not in the top 10 for these keywords. An independent page has better chances on the narrower terms in the table above.

### 8. Brand search: `/about` ranks 5 for "nikola balic"

- "nikola balic" brings 198 impressions to the site in the last 90 days at position 5.5. In spring, it brought 83 impressions at position 9.6.
- `/about` gets 181 of these impressions and 6 clicks at position 5.2.
- "nikola balić" brings 69 impressions at position 4.3. `/about` gets 65 of these impressions and 4 clicks.
- Live rank for "nikola balic", desktop, US: LinkedIn 1, Daytona 2, `/about` 3, the GitHub profile 4, dev.to 14, and the homepage 17.
- The about page improved. The homepage gets 268 impressions at position 6.4 and does not rank for the name in the live check.

Impact: low. The brand queries already bring clicks to `/about`.

Fix: this is an experiment. Add "Nikola Balic" without the diacritic as `alternateName` in the Person schema. Use the name as the anchor text of more internal links to the homepage.

State on 2026-12-24: no change. The Person schema already has "Nikola Balic" as `alternateName` (`src/config/author.ts`). The anchor text of the links to the homepage is an editorial decision for Niko.

### 9. Authority: rank 37 and a flat backlink profile

- DataForSEO rank: 37 of 100. This is not an Ahrefs Domain Rating. Use it only as a proxy.
- 1,498 backlinks from 233 referring domains (224 main domains). 53 referring domains are `nofollow`.
- Spam score of `nibzard.com`: 3 of 100.
- The summary of DataForSEO shows `broken_pages: 23` and `broken_backlinks: 0`. Two pulls of `backlinks/backlinks` with the filter `is_broken` on 2026-12-24 returned 0 backlinks. So no backlink points to a broken page, and no redirect can recover a link. The site has 23 draft posts, and a draft returns status 404. I cannot confirm that the 23 pages are the drafts, because the API did not list them.

Top referring domains, sorted by rank:

| Domain | Rank | Links | Linking pages |
|---|---|---|---|
| agentic-patterns.com | 28 | 158 | 146 |
| webtagr.com | 26 | 27 | 27 |
| scour.ing | 20 | 43 | 39 |
| aidar.lol | 17 | 334 | 150 |
| netwrck.com | 17 | 27 | 14 |
| nestedtech.com | 16 | 44 | 21 |
| stacker.news | 14 | 35 | 35 |
| nibzard.github.io | 11 | 4 | 4 |
| tldr.tech | 10 | 20 | 18 |
| linkedl.ist | 9 | 62 | 62 |

- No referring domain has a rank above 28. The 50 domains with the highest rank start at rank 28. By their names, many look like directories and link collections. I did not visit them.
- The GitHub repository `nibzard/awesome-agentic-patterns` ranks 1 for "awesome agentic patterns" and 2 for "awesome agentic ai". It is the asset with the best ranks in this audit.
- The May plan lists `/awesome-agentic-patterns` as a page of `nibzard.com`. That is not correct. The URL returns 404 today, and the ranking asset is the GitHub repository.

Impact: the low authority makes it difficult to rank for competitive terms. Pillars need links to compete.

### 10. Small on-page defects

- The homepage links to 3 of the 92 posts: `/agent-labs`, `/agentic-handbook`, and `/imagination`. It has no link to `/claude-code`, `/qwen4-pi`, `/claude-zhipu`, or `/dotfiles`. Only `/log/` links to all posts. `/tags/`, `/projects/`, `/now/`, `/thoughts/`, `/ideas/`, and `/images/` link to almost no post.
- `/ai-coding-agents` has 4 H1 tags and 430 words. It is the only page of the 238 sitemap URLs with more than one H1. Labs tracks this page at rank 6 for "crush agent" (260 searches per month, CPC $24.74). The page is not in the live top 10 today. It had 74 impressions in the last 90 days.
- 6 posts have fewer than 510 words: `/instantiation-era` (400), `/ai-coding-agents` (430), `/converted` (440), `/imagination` (450), `/coherence` (468), `/x-grok-algorithm` (507).
- Static pages have short titles and descriptions. Title and description lengths: `/log/` 17 and 52 characters, `/now/` 13 and 30, `/thoughts/` 18 and 46, `/projects/` 18 and 61.
- Each page outputs 3 meta tags 2 times: `author`, `twitter:creator`, and `viewport`. DataForSEO reports this on 242 pages. The 2 `author` tags have different spellings: "Nikola Balic" and "Nikola Balić". I saw this on the homepage, `/claude-code`, and `/tags/ssh/`.
- A request to `http://nibzard.com` needs 2 redirects: first to `https://nibzard.com/`, then to `https://www.nibzard.com/`. One redirect with both changes is faster.
- Search Console still lists 20 URLs on `https://nibzard.com` in the last 90 days, with 132 impressions and 1 click. The 308 redirect to `www` works, so these rows will decrease.

State on 2026-12-24:

- `/ai-coding-agents` has 1 H1 tag, 6 H2 tags, and 1 table. Its main region has about 535 words. It is still a short post.
- Each page outputs each of the 3 meta tags once.
- The list pages have new titles and descriptions. The section "Changes in the repository on 2026-12-24" lists their lengths.
- The homepage still links to 3 posts. The featured posts are an editorial decision for Niko.
- `http://nibzard.com` needs 1 redirect since the same day. A rule at Cloudflare sends `http://nibzard.com/<path>` to `https://www.nibzard.com/<path>` with status 308, and it keeps the query string. The rule is "HTTP apex to HTTPS www in one redirect" in the phase `http_request_dynamic_redirect`. The zone is not in the repository.

## Fixed since May 2026

- The homepage has an H1: "Tools for agents. Notes for humans."
- The homepage description has 112 characters.
- `og:description` is on all 238 sitemap URLs.
- `http://nibzard.com` returns 308 to `https://www.nibzard.com/` in 1 redirect, since a rule at Cloudflare went live on 2026-12-24. At the time of the audit, it needed 2 redirects: first to `https://nibzard.com/`, then to `https://www.nibzard.com/`. The "HTTPS check FAIL" of May was a false result of the script.
- The crawl found 0 broken links and 0 broken resources. May showed 101 broken internal links.
- `https://nibzard.com` returns 308 to `https://www.nibzard.com/`. In May, URLs without `www` had 1,710 impressions, and URLs with `www` had 53,076. The host split is solved. `www` is the canonical host, which is the opposite of the May suggestion.
- The certificate is valid until 2027-03-05. The site uses HTTP/2. A missing page returns status 404. The crawl found 0 redirect chains.
- Old URLs of the form `/log/<slug>/` return 301 to `/<slug>`.

## Changes in the repository on 2026-12-24

Niko asked for all the fixes that need only the repository. These changes are committed on `main` in 7 commits, from `1c4a6b3` to `34b5711`.

| Commit | Change |
|---|---|
| `1c4a6b3` | The slash form of a page that renders on demand returns 308. 6 old paths return 301 |
| `1beaf79` | The 4 utility pages have `noindex, follow`. Each page outputs each of 3 meta tags once |
| `b12a05d` | The sitemap has 130 URLs in 3 files |
| `58a2df3` | Titles of 60 characters or fewer. Titles and descriptions of tag pages and list pages |
| `f176043` | Repairs of internal links in 21 posts, and the repair of `/ai-coding-agents` |
| `0f7a5b8` | Tests of the build output and the script `pnpm run test:seo` |
| `34b5711` | The sprint document, the lessons, and the Search Console snapshot of 2026-12-24. This report is not in git |

| Finding | Change | Files |
|---|---|---|
| 2 | The form with a trailing slash of a page that renders on demand returns 308 to the form without a slash. Static pages do not change, because the host serves them at both forms. | `src/middleware.ts`, `src/utils/siteUrls.ts` |
| 3 | Each of the 22 posts without index has at least one link from the body of another public post. 14 posts have a new section "Related on this site" at the end. 3 posts have a new link in the text. | 17 posts in `src/content/log/` |
| 5 | The site name is added to a title only when the full title has 60 characters or fewer. | `src/utils/pageTitle.ts`, `src/layouts/LogEntryLayout.astro` |
| 6 | The 4 utility pages `/search`, `/styles`, `/unsubscribe`, and `/supervision` have `noindex, follow` and are not in the sitemap. A new file, `sitemap-tags.xml`, lists the 28 tag pages with 3 or more posts. The sitemap has 130 URLs in 3 files. Before the change, it had 238 URLs in 2 files. | `astro.config.mjs`, `src/pages/sitemap-tags.xml.ts`, `src/utils/sitemap.ts`, `src/layouts/BaseLayout.astro`, 4 pages |
| 7 | `/ai-coding-agents` has 1 H1 tag, a table "Choose by task", a note on the date of the snapshot, and a section "Go deeper" with 4 links. | `src/content/log/ai-coding-agents.md` |
| 6 | Each tag page has the title "Articles on <tag>" and a description with the count of the articles and the titles of the newest ones. Before the change, the title was "Tag: <tag>" and the description had 37 characters on all 132 pages. | `src/pages/tags/[tag].astro` |
| 10 | Each page outputs `author`, `twitter:creator`, and `viewport` once. | `src/layouts/BaseLayout.astro` |
| 10 | The list pages `/log`, `/now`, `/thoughts`, `/projects`, and `/tags` have a title and a description. The table below lists their lengths. | 5 pages |
| 9 | 6 old paths return 301 to the page that replaced them: `/blog` to `/log`, `/blog/<slug>` to `/<slug>`, `/elements` to `/styles`, `/amplification-bottlenecks` to `/amplification`, `/ai-research-revolution` to `/ai-research`, and `/250520` to `/blink`. | `src/utils/siteUrls.ts`, `src/middleware.ts` |
| New | 8 links to draft posts are removed: 7 on `/great-coding-agent` and `/waves`, and 1 on `/supervision`. A draft returns status 404. The text of the links stays. | 2 posts, `src/pages/supervision.astro` |
| New | 2 links on `/2025-year-in-review` used the form with a slash, so each one caused a redirect. | 1 post |
| New | 5 links to the 2 tag pages with a space in the name are encoded, for example `/tags/ai%20code`. | `src/layouts/LogEntryLayout.astro`, `src/pages/tags/index.astro` |

| Page | Title before | Title now | Description before | Description now |
|---|---|---|---|---|
| `/log` | 17 characters | 51 characters | 52 characters | 125 characters |
| `/now` | 13 | 46 | 30 | 71 |
| `/thoughts` | 18 | 44 | 46 | 102 |
| `/projects` | 18 | 53 | 61 | 123 |
| `/tags` | Not measured | 48 | Not measured | 110 |

Checks on 2026-12-24:

- `pnpm run build` completes with 0 warnings and 0 errors.
- `pnpm run test:seo` has 21 tests. All pass on a fresh dev server.
- `node --test tests/seo-build.test.mjs` has 9 tests. All pass on the build output.
- `tests/redirects.test.mjs` and `tests/projects.test.mjs` have 14 tests. All pass on the same dev server.
- A script requested all 265 pages of the build and followed 9,510 internal links. It found 0 dead links, 0 links to a redirect, and 0 links with a character that needs encoding. Before these changes, it found the 8 links to drafts, the 2 links with a redirect, and the 5 links without encoding.
- `astro check` did not run, because it ran out of memory on the audit machine. The TypeScript compiler found 0 errors in the changed TypeScript files. It found 30 errors in other files, and they existed before the change.

Checks on the live site after the deployment of 2026-12-24:

- A script requested all 130 sitemap URLs. Each one returns status 200. Each one has 1 title of 60 characters or fewer, and no title is used twice. Each one has exactly 1 description, 1 H1 tag, and a canonical URL that equals the sitemap URL. Each of the 3 meta tags `author`, `twitter:creator`, and `viewport` appears once.
- The sitemap index lists 3 files: `sitemap-articles.xml` with 92 URLs, `sitemap-tags.xml` with 28 URLs, and `sitemap-0.xml` with 10 URLs. It has no utility page and no URL with a form that differs only in the case or the slash.
- `/claude-zhipu/?x=1` returns 308 to `/claude-zhipu?x=1`. The 6 old paths return 301. `/tags/agents/` has the title "Articles on AGENTS - nibzard". The 4 utility pages have `noindex, follow`.
- `http://nibzard.com/claude-code?x=1` reaches `https://www.nibzard.com/claude-code?x=1` in 1 redirect. `https://nibzard.com/claude-code?x=1` and `http://www.nibzard.com/claude-code?x=1` also need 1 redirect.
- I did not repeat the crawl of all internal links on the live site. That crawl ran on the build of the same commit.

Tests that are new or extended: `tests/internal-links.test.mjs`, `tests/seo-build.test.mjs`, `tests/head-tags.test.mjs`, `tests/page-title.test.ts`, `tests/site-urls.test.ts`, `tests/sitemap.test.ts`, and `tests/redirects.test.mjs`. The script `pnpm run test:seo` runs 5 of these files.

A baseline for the next comparison is in `.seo/gsc-snapshots/2026-12-24/`.

Not changed:

- `/admin/` is the page of the content management system. It has no `noindex` tag, no description, and no internal link. Search Console reports that Google does not know the URL. TinaCMS generates that page, so I did not change it.
- The descriptions of `/about` (134 characters) and `/consulting` (141 characters) are longer than the limit of 130 characters that the articles use. A search engine shows them without a cut. They are the copy of Niko.

## Strengths

- 92 public posts with a median of 1,304 words. 76 of 92 posts have 800 or more words.
- All 92 posts have BlogPosting schema and BreadcrumbList schema. All 238 sitemap URLs have a description and `og:description`.
- The canonical URL equals the sitemap URL on all 238 sitemap URLs. Each sitemap URL returns status 200.
- `/claude-code` is the page with the most clicks: 127 clicks in spring, and 65 in the last 90 days (39% of the clicks of the site). An AI Overview cites it for its main query.
- `/qwen4-pi` brought 868 impressions and 17 clicks in its 2 first weeks.
- `/berghain` ranks 4 for "berghain challenge". `/about` ranks 3 for "nikola balic".
- The site offers a markdown alternate for each post, `llms.txt`, and `llms-full.txt`.
- DataForSEO Labs tracks 8 keywords for `nibzard.com` in the US top 100. The best ranks are 6 for "crush agent" and 14 for "berghain definition".

## Limits of this audit

- Search Console data ends on 2026-12-21. Data for the AI features starts on 2026-05-18, and Search Console does not separate AI Overviews from AI Mode.
- Search Console hides most queries. Its query rows show about 30% of the impressions in the last 90 days. Page rows sum to 11,563 impressions, and the site total is 10,412.
- DataForSEO data covers the US only. 73% of the impressions in Search Console come from other countries.
- URL Inspection shows the status at the time of the call. Google can change the status later.
- The causes of the fall and of the missing index are not visible in the data. I list the facts and mark the interpretations.
- The crawl stopped at the limit of 300 pages. It covered all 238 sitemap URLs and 62 other URLs. It did not cover the 23 drafts, 1 of the 3 cross-posts, and the individual entries for thoughts, now, images, and ideas. I checked the head tags of all 238 sitemap URLs with my own script.
- DataForSEO returned the result URLs of the live SERPs as `google.com/goto` redirect links. I identified the sites with the `website_name` and `breadcrumb` fields. I cannot see if Google ranks the form with a slash or the form without a slash.
- Google Ads rounds the volumes. 11 of the 177 keywords returned no volume.
- DataForSEO Labs tracks 8 keywords for `nibzard.com`, but Search Console shows 10,412 impressions in 90 days. Labs gives a floor for a small site.
- DataForSEO rank is not an Ahrefs Domain Rating.
- The changes in the repository are live since 2026-12-24, but Search Console data ends on 2026-12-21. Search Console data cannot show their effect yet.
- DataForSEO counts 23 broken pages but does not list them, because no backlink points to them. The site has 23 draft posts. I cannot confirm that they are the same pages.
- The crawl of all internal links and the tests ran on the audit machine, not on the live site. I checked the live site for the redirects, the sitemap, and the head tags of the 130 sitemap URLs only. The host can serve a page differently from the local build.

## How to pull Search Console data again

The key is in the pass entry `seo/nibzard-analytics-service-account`. The service account of that key is a user of the Search Console property `sc-domain:nibzard.com`.

A snapshot of the results is in `.seo/gsc-snapshots/2026-12-24/`. It holds the page, query, country, and device rows of the last 90 days, and the index status of 210 URLs. Search Console shows no history of an index status, so compare new results with `Index status.csv`.

```bash
GSC_PASS_PATH=seo/nibzard-analytics-service-account \
  node ~/.claude/skills/search-console/scripts/gsc.mjs query sc-domain:nibzard.com \
  '{"startDate":"2026-09-23","endDate":"2026-12-21","dimensions":["page"],"type":"web"}' --all
```

The same script has the commands `sites`, `inspect`, and `sitemaps`. Do not add `rowLimit` to a payload with `--all`.

## Cost

| Call | Count | Cost |
|---|---|---|
| Search Console API: about 60 performance queries, 210 URL inspections, 2 list calls | About 270 | Free |
| Labs `domain_rank_overview` | 1 | $0.012120 |
| Labs `ranked_keywords` | 1 | $0.012960 |
| Backlinks summary | 1 | $0.024036 |
| Backlinks referring domains | 1 | $0.025800 |
| Labs `keyword_suggestions` | 5 | $0.084840 |
| Google Ads search volume | 1 | $0.090000 |
| SERP live advanced: 9 at depth 20, 15 at depth 10 | 24 | $0.114000 |
| OnPage crawl, 300 pages | 1 | $0.045000 |
| Audit total | 35 paid calls | **$0.408756** |
| Backlinks list with the filter `is_broken`, after the audit | 2 | $0.048000 |
| **Total** | 37 paid calls | **$0.456756** |

- Balance before the audit: **$46.360024**.
- Balance after the audit: **$45.951268**.
- Balance after the 2 calls for the broken pages: **$45.903268**.
- The total is $0.06 above the quoted range of $0.15 to $0.40. The 2 calls for the broken pages cost $0.048. The rest comes from the price of a live SERP call: $0.004 at depth 10 and $0.006 at depth 20. The skill notes list $0.002. A call of `backlinks/backlinks/live` costs $0.024.
- 2 requests for search volume failed because of invalid keywords. DataForSEO did not charge them.

## Next actions

"Done in the repository" means that the change is committed on `main`.

| # | Action | Type | Effort | State on 2026-12-24 |
|---|---|---|---|---|
| 1 | Commit the changes in the section "Changes in the repository", push, and confirm the deployment. | Quick win | Done | Done on 2026-12-24: 6 commits with the changes on `main`, from `1c4a6b3` to `0f7a5b8`, and 1 commit with the documents. The live site shows the changes |
| 2 | Confirm in Search Console that the sitemap index lists 3 files with 130 URLs. Search Console needs some days for the next download. | Quick win, only Niko | 2 minutes | Open. The 3 files are live since 2026-12-24 |
| 3 | Return a 308 redirect from the slash form of each page that renders on demand. | Quick win | Done | Done in the repository |
| 4 | Submit `https://www.nibzard.com/sitemap-index.xml` in Search Console. | Quick win, only Niko | 1 minute | Done by Niko on 2026-12-24 |
| 5 | Omit the suffix of a title when the full title is longer than 60 characters. | Quick win | Done | Done in the repository |
| 6 | Exclude the 4 utility pages and the tag pages with fewer than 3 posts from the sitemap. Add `noindex, follow` to the 4 utility pages. | Quick win | Done | Done in the repository |
| 7 | Update the 22 posts that Google does not index, then request indexing for each one in the browser. | Quick win, only Niko | 4 hours | Partly done. The links from other posts are live |
| 8 | Merge the 6 short posts of Finding 3 into a stronger post, or expand them. | Quick win, only Niko | 4 hours | Open |
| 9 | Add a 301 redirect for each broken page that has backlinks. | Quick win | None | Closed. No backlink points to a broken page. 6 old paths return 301 now |
| 10 | Repair `/ai-coding-agents`: 1 H1 and more content. | Quick win | Done | Done in the repository. The post is still short |
| 11 | Keep `/claude-code` up to date. It brings 39% of the clicks of the site, and an AI Overview cites it. | Quick win, only Niko | 1 hour per month | Open |
| 12 | Decide on `/berghain`: update it for "berghain simulator", or merge it. | Quick win, only Niko | 30 minutes | Open. The post links to its second part now |
| 13 | Publish or rewrite the 7 drafts that public pages referred to. Then restore the 8 links from the git history, if you want them. | Quick win, only Niko | 1 day | Open |
| 14 | Set `featured: true` on `/claude-code` and `/claude-zhipu`, so that the homepage links to the 2 posts with the most impressions. | Quick win, only Niko | 2 minutes | Open. This is an editorial decision |
| 15 | Commit the pass entry `seo/nibzard-analytics-service-account` in the dotfiles repository. | Quick win, only Niko | 2 minutes | Open |
| 16 | Change the redirect of `http://nibzard.com` at Cloudflare, so that it needs 1 hop. | Quick win | Done | Done on 2026-12-24 with the rule "HTTP apex to HTTPS www in one redirect" |
| 17 | Publish one post on a new tool each month, and update the old posts. `/qwen4-pi` shows the pattern. | Structural | Continuous | Open |
| 18 | Ship the multi-agent orchestration pillar first. Target "multi agent orchestration frameworks", "claude multi agent orchestration", and "multi agent orchestration patterns". | Structural | 1 to 2 weeks | Open |
| 19 | Ship the agent loop pillar second. Target "agent loop", "agentic loop", and "ai agent loop". Move the design patterns content into it as a section. | Structural | 1 to 2 weeks | Open |
| 20 | Move the Claude Code skills pillar to the third position. Target "how to add skills to claude code", "best claude code skills", and "claude code plugins vs skills". | Structural | 1 to 2 weeks | Open |
| 21 | Get links from sites with a rank above 30. Offer one data point to an author of a comparable blog each quarter. | Structural | Continuous | Open |
| 22 | Pull the Search Console data again after 4 to 6 weeks. Compare the pages with the tables in this report and with `.seo/gsc-snapshots/2026-12-24/`. | Quick win | 30 minutes | Open |
