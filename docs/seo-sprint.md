# SEO Sprint — nibzard.com

> Persistent plan. Lives at `docs/seo-sprint.md`. Updated after every phase. **Do not delete.**

**Created:** 2026-05-13
**Last updated:** 2026-12-24 (DataForSEO audit and live Search Console data; the fixes are committed on `main` and live, and a redirect rule at Cloudflare makes `http://nibzard.com` 1 hop. The full audit report is `nibzard.com-seo-audit-2026-12-24.md` in the working directory. It is not in git. This document holds the findings that the next session needs.)
**Domain:** https://nibzard.com
**Domain Rating (Ahrefs Free):** STUBBED — Ahrefs Free Authority Checker was Cloudflare-CAPTCHA-blocked under the hobby-tier Steel session (no CAPTCHA solving on hobby plan). Ubersuggest and Open PageRank also gated. **Action required:** Niko has Ahrefs access from past Daytona work — please paste DR here, OR sign up for a free Open PageRank API key (https://www.domcop.com/openpagerank/) and re-run Recipe A. Heuristic estimate based on age + activity: DR ~10-25 (do not act on this number).
**Update 2026-12-24:** The Ahrefs DR is still missing. The DataForSEO rank for `nibzard.com` is 37 of 100. This rank is a proxy. It is not an Ahrefs DR, and the two scales are not the same.
**Persona:** AI engineers + indie devs shipping production agent systems; secondary growth marketers in dev-tools / AI infra.
**Free tier:** N/A (free content site)
**Adaptation note:** This is a personal site, not a SaaS product. Phase 1 (alternatives) and Phase 2 (compare) are **N/A** for this site shape — covered in `.seo/brand.md`.

---

## Phase tracker

### Phase 0 — Technical foundations

**Status:** 4 of 5 items from May are fixed (re-checked 2026-12-24). The audit of 2026-12-24 added 8 items at the end of the list. 6 of them are fixed and live, 1 is partly fixed, and 1 is done in Search Console. The fixes are committed on `main` and are live since 2026-12-24.
**Why first:** content phases on a broken technical base waste effort.
**Acceptance:** every item below resolved.

- [x] **Homepage has no `<h1>` tag** — `src/pages/index.astro` renders content collections but no top-level H1. Add `<h1>nibzard</h1>` or similar above the feed. Otherwise Google has no obvious topical anchor on the most-linked page. **Fixed by 2026-12-24:** the homepage H1 is "Tools for agents. Notes for humans."
- [ ] **Meta description on homepage is 41 chars** — "all things AI agents, growth and startups". Expand to 140-160 chars. Suggest: "Detailed writeups on multi-agent orchestration, AI engineering patterns, and what actually works in production. From Nikola Balić (nibzard) — 50+ shipped AI projects." **Re-checked 2026-12-24:** the description has 112 characters. It is longer than 41, but below the 140-160 target. Open, low priority.
- [x] **`og:description` missing on homepage** — add it to `BaseLayout.astro`'s OG block. Without it, link previews on social are blank/auto-filled. **Fixed by 2026-12-24:** `og:description` is on all 238 sitemap URLs.
- [x] **HTTPS check FAIL** — flagged by `tech_audit.py` ("HTTP works without redirecting to HTTPS"). May be a script false positive (Vercel handles HTTP→HTTPS at the edge, our script doesn't follow Vercel-style edge redirects perfectly). **Verify manually**: `curl -I http://nibzard.com` and confirm response is 301/308 → https://. If yes, this is the script's gap, not a real issue. **Verified 2026-12-24:** `http://nibzard.com` returns 308 to `https://nibzard.com/`. Then `https://nibzard.com/` returns 308 to `https://www.nibzard.com/`. The May result was a false result of the script. One small defect stayed open: a request to `http://nibzard.com` needed 2 redirects. **Fixed later on 2026-12-24:** a redirect rule at Cloudflare sends `http://nibzard.com/<path>` to `https://www.nibzard.com/<path>` in 1 redirect. The rule keeps the path and the query string.
- [x] **101 broken internal links** — from `scripts/link_audit.py`. Run cleanup pass: `python3 /Users/nikola/.claude/skills/seo-sprint/scripts/link_audit.py /Users/nikola/dev/nibzard-web --base-host nibzard.com --broken-only`. Fix each (correct slug or remove link). Examples: `/log/architecture` links to `/some-article` (placeholder); `/log/hn-hug` references several `/images/...` files that don't exist in `public/images/`. **Verified 2026-12-24:** a DataForSEO crawl of 300 pages found 0 broken links and 0 broken resources. Both examples are fixed: `/architecture` has no link to `/some-article`, and all 6 images on `/hn-hug` return 200.

**New items from the audit of 2026-12-24.** The evidence and the numbers are in this list. The audit report `nibzard.com-seo-audit-2026-12-24.md` has more detail, but it is not in git.

- [x] **Trailing slash: each post has 2 URLs** — `/claude-code` and `/claude-code/` both return 200, and each form declares itself as canonical. Confirmed on all 92 posts. Cause: `BaseLayout.astro:39` builds the canonical from `Astro.url.pathname` in `server` mode, and `trailingSlash` is not set. Fix: normalize the pathname for the canonical, then return a 308 redirect from the slash form. Keep the form without a slash, because the sitemap uses it. **Live Search Console, 2026-12-24:** URL Inspection of all 92 posts in both forms shows that Google indexes 60 posts only at the form without a slash, 10 posts only at the form with a slash (`/agent-web`, `/ai-coding-agents`, `/berghain`, `/claude-zhipu`, `/fre-production`, `/meat-moat`, `/mention-engineering`, `/oracles`, `/shower-to-production`, `/trust`), and 22 posts not at all. The form with a slash got 40% of the post impressions in spring 2026 and 15% in the last 90 days. Google showed `/claude-zhipu` at the form with a slash until May 2026, at the form without a slash from May to October 2026, and at the form with a slash again from October 2026. Expect a movement of rank for `/berghain` and `/claude-zhipu` for 2 to 4 weeks after the fix. **Fixed 2026-12-24, committed on `main`:** `src/middleware.ts` returns a 308 redirect from the form with a slash of each page that renders on demand. The form without a slash stays. `tests/redirects.test.mjs` checks the redirects.
- [x] **56% of the sitemap is thin tag URLs** — 132 tag pages and `/tags/` are in the sitemap. 128 of the 133 tag URLs have fewer than 300 words. 81 of the 132 tag pages list 1 post. Tag pages got 1,397 impressions and 1 click in the May snapshot. Live Search Console: 1,386 impressions and 1 click from 2026-02-13 to 2026-05-12, and 161 impressions and 0 clicks in the last 90 days (45 URLs). Fix: exclude tag pages with fewer than 3 posts from the sitemap. **Fixed 2026-12-24, committed on `main`:** `src/pages/sitemap-tags.xml.ts` lists the 28 tag pages with 3 or more posts. `astro.config.mjs` keeps the other tag pages out of the sitemap.
- [x] **4 utility pages are in the sitemap** — `/search/`, `/styles/`, `/unsubscribe/`, and `/supervision/`. Fix: exclude them from the sitemap and add `noindex, follow`. **Fixed 2026-12-24, committed on `main`:** the 4 pages have `noindex, follow` and are not in the sitemap.
- [x] **Half of the post titles are too long** — the template adds " - Log - nibzard" (16 characters). 46 of 92 titles are longer than 60 characters. Fix: change the suffix to " - nibzard", or omit it for long titles. **Fixed 2026-12-24, committed on `main`:** `src/utils/pageTitle.ts` adds " - nibzard" only when the full title has 60 characters or fewer. No static page of the build has a title longer than 60 characters.
- [x] **`/ai-coding-agents` has 4 H1 tags and 430 words** — it is the only sitemap page with more than one H1. Labs sees it at rank 6 for "crush agent". **Fixed 2026-12-24, committed on `main`:** the post has 1 H1 tag, 6 H2 tags, and 1 table. The main region has about 535 words. The post is still short.
- [x] **3 meta tags appear 2 times on 242 pages** — `author`, `twitter:creator`, and `viewport`. The 2 `author` tags have different spellings ("Nikola Balic" and "Nikola Balić"). **Fixed 2026-12-24, committed on `main`:** each page outputs each of the 3 tags once (`src/layouts/BaseLayout.astro`).
- [x] **Speed and article metadata were not in the audit** — found on 2026-12-24 after the audit. Lighthouse on a phone: homepage 98, `/log/` 97, `/vacuum` 93, `/claude-code` 83, `/berghain` 46. Fixed in the repository: WebP copies with real sizes (19.6 MB to 4.2 MB), a later start for Clarity, and correct dates, image, and Open Graph tags on each post. **Measured on the live site 2026-12-25, median of 3 runs:** homepage 92, `/log/` 88, `/vacuum` 84, `/claude-code` 79, `/berghain` 68. The scores before are from 1 run for each page, so small differences prove nothing. The blocking time of `/berghain` fell from 3,140 ms to 434 ms. The simulated Largest Contentful Paint of the homepage (2.8 s) and of `/log/` (2.9 s) is still higher than before (1.6 s and 1.8 s), and the cause is not known. A preload of the body font made it worse (3.5 s and 3.9 s), so it was removed.
- [x] **`/claude-code` and `/x-grok-algorithm` had old or thin content** — updated on 2026-12-24 from the official docs and the X repository. The homepage has a "Most read" list. Request indexing for `/x-grok-algorithm` after the deployment.
- [ ] **22 of the 92 public posts are not in the Google index** — URL Inspection on 2026-12-24: Google crawled 15 posts and did not index them, and does not know the other 7. Five of the 22 had more than 100 impressions in spring 2026: `/x-grok-algorithm` (2,476), `/ai-bottleneck` (263), `/agentprobe` (201), `/chrome-extension-ai` (143), and `/startup-moat` (132). All 22 return status 200, and `sitemap-articles.xml` lists them. The cause is not visible in the data. Fix: update each post and request indexing in Search Console, merge or expand the 6 posts with fewer than 750 words, and link to them from `/claude-code`, `/dotfiles`, and `/claude-zhipu`. The list of the 22 is in Finding 3 of the audit report. **Partly fixed 2026-12-24, committed on `main`:** each of the 22 posts has at least one link from the body of another public post now. 14 posts have a new section "Related on this site". The update of the posts and the request for indexing are open.
- [x] **Search Console lists 1 of the 2 sitemap files** — only `sitemap-0.xml` (submitted 2025-07-17, last downloaded 2025-10-01, 95 URLs submitted, 0 indexed). `sitemap-articles.xml`, the file with the 92 posts, was never submitted. Fix: submit `https://www.nibzard.com/sitemap-index.xml` in Search Console. Only Niko can do this, because the service account has a read-only scope. **Done 2026-12-24:** Niko submitted the sitemap index. Search Console downloaded it on the same day and read 238 URLs from the 2 files, with 0 errors and 0 warnings. The index is live with 3 files and 130 URLs since 2026-12-24.

### Phase 1 — Alternatives pages

**Status:** **N/A — skipped for personal blog**
**Reason:** No SaaS competitors. Adaptation captured in `.seo/brand.md`.

### Phase 2 — Comparison pages

**Status:** **N/A — skipped for personal blog**
**Reason:** No "X vs Y" purchase intent for a personal blog.

### Phase 3 — Use-case / `/for/` pages

**Status:** optional (low priority for personal blogs; revisit after pillars ship)

If pursued later, candidate pages:
- `/for/ai-engineers` — landing the AI-engineer audience explicitly
- `/for/growth-marketers` — bridging Niko's growth + AI lanes (rare positioning)

Skip until Phase 4 has shipped 3+ pillars.

### Phase 4 — Pillar + cluster playbooks **(MAIN PLAY)**

**Status:** pending
**Pattern:** `references/patterns/playbooks.md`
**Why this is the main play:** for a content site, long-form authority pillars + cluster posts are the SEO engine. Niko already has ~50+ log posts that can be re-organized into clusters around 3-4 pillars. Each pillar absorbs the topical authority of its cluster.

**Pillar candidates** (with real Google Autocomplete signal from Recipe C):

| Pillar URL | Target keyword | Autocomplete signal | Status |
|---|---|---|---|
| `/playbooks/multi-agent-orchestration` | multi-agent orchestration patterns | strong (autocomplete: "patterns", "frameworks", "claude") | pending |
| `/playbooks/claude-code-skills` | claude code skills guide | strong (autocomplete: "marketplace", "examples", "library", "directory", "folder") | pending |
| `/playbooks/ai-agent-design-patterns` | ai agent design patterns | moderate (autocomplete: "github", "anthropic", "book", "react") | pending |
| `/playbooks/agent-loop-architecture` | agent loop architecture | niche (autocomplete: "diagram", "claude code", "anthropic", "design") | pending |

**Update 2026-12-24: new order and new evidence.** Source: Google Ads search volume for the US through DataForSEO. All 4 pillars are still pending. The order changes.

| Priority | Pillar | Head keyword | 12-month average | Dec 2025 | Nov 2026 | KD |
|---|---|---|---|---|---|---|
| 1 | Multi-agent orchestration | multi-agent orchestration | 1,000 | 390 | 1,600 | 42 |
| 2 | Agent loop architecture | agent loop | 1,300 | 390 | 1,900 | |
| 2 | Agent loop architecture | agentic loop | 880 | 170 | 1,000 | |
| 3 | Claude Code skills | claude code skills | 12,100 | 9,900 | 2,400 | 45 |
| Merge into pillar 2 | AI agent design patterns | agentic design patterns | 1,900 | 4,400 | 390 | |

- **Orchestration first.** Demand grows 4 times in 12 months, the CPC is $26.22, and the KD is 42.
- **Agent loop second.** "agent loop" grows from 390 to 1,900. "agentic loop" grows from 170 to 1,000.
- **Skills third, not first.** This reverses the recommendation of May. "claude code skills" peaked at 27,100 in March 2026 and fell to 2,400 in November 2026 (−91%). The KD is the highest of the 4 pillars.
- **Merge "ai agent design patterns" into the agent loop pillar.** Demand fell 91% from December 2025.
- **Target the narrower terms first.** Large vendor sites and YouTube hold the top 3 results for each head keyword. Terms with a KD of 30 or lower: "multi agent orchestration frameworks" (260, KD 27), "claude multi agent orchestration" (140, KD 24), "multi agent orchestration patterns" (40, KD 30), "ai agent loop" (170, KD 22), "what is multi agent orchestration" (90, KD 20), "best claude code skills" (720, KD 24), "how to add skills to claude code" (720, KD 26), and "claude code plugins vs skills" (70, KD 2).

**Acceptance per pillar:**
- ≥1500 words
- TL;DR callout in first 100 words
- Table of contents with anchor links
- 5-10 H2 sections, each 200-300 words minimum
- Links to 5+ existing log posts (as the cluster supporting it)
- Schema.org Article (or HowTo where applicable) + FAQPage + BreadcrumbList
- ≥5 inbound links from existing log posts within 30 days of shipping

**Cluster identification:**

Run `git ls-files src/content/log/` and group by pillar. Approximate clusters (verify by reading post titles):

- **Multi-agent orchestration cluster** (~15-20 posts): theloop, transformer-orchestration, self-healing-agents, yolo-agents, structure, wrappers, search-translator, etc.
- **Claude Code skills cluster** (~5-10 posts): unified-skills, "one skill to rule them all", related Claude Code writing
- **AI engineering / production cluster** (~10-15 posts): startup-moat, embeddings-vs-structure, demos-vs-production, vacuum, etc.
- **AI agent design patterns cluster** (~5-10 posts): agentic-ai-handbook material, agent design patterns
- **AI startup growth cluster** (~5-10 posts): 20-year-playbook, developer-trust, 10-touchpoint-rule

### Ongoing — Striking-distance boosts

**Status:** **active — live GSC data analyzed 2026-12-24 (data to 2026-12-21); live ranks re-checked 2026-12-24**
**Pattern:** `references/striking-distance.md`
**Source:** Live Search Console API on 2026-12-24 (web search, all countries and devices). The windows are the last 90 days (2026-09-23 to 2026-12-21) and the same 90 days one year earlier. The snapshot of 2026-05-13 stays in the repository for history: `.seo/gsc-snapshots/2026-05-13/`.
**Superseded 2026-12-24:** the live data gives about 180 clicks per quarter with the method below, not 1,500. See "The estimate" below.
**Why this was the #1 priority in May:** the GSC data reveals **~1,500 clicks/quarter on the table** — current ~450 clicks could be ~1,950 if striking-distance pages move from pos 5-10 to pos 1-3. That's 3-4x traffic from work on pages that **already rank**, no new content needed.

**Update 2026-12-24: read this before the backlog.**

- **The GSC connection works since 2026-12-24.** The audit used a read-only service account of a Google Cloud project of Niko. Its key is in the pass entry `seo/nibzard-analytics-service-account`. To pull data, run `GSC_PASS_PATH=seo/nibzard-analytics-service-account node ~/.claude/skills/search-console/scripts/gsc.mjs query sc-domain:nibzard.com '<payload>'`. Search Console rejects the service account of the `search-console` skill, so do not spend time on that account.
- **Search traffic fell since May.** From 2026-02-13 to 2026-05-12, the site had 415 clicks and 47,548 impressions. That is 32.6 clicks and 3,740 impressions per week. The last 90 days have 165 clicks and 10,412 impressions. The 8 weeks from 2026-09-21 to 2026-11-15 have 10.5 clicks and 595 impressions per week. Clicks fell 68% and impressions fell 84%. `/claude-code`, `/claude-zhipu`, `/ssh-tunnel-cloudflare`, and `/agentic-handbook` cause 80% of the loss of impressions.
- **Most top pages lost positions.** Search Console positions are averages over 90 days on all devices. Live ranks are for desktop in the US, 2026-12-24:

| Page | Query | Spring 2026 position | Last 90 days | Live rank |
|---|---|---|---|---|
| `/claude-zhipu` | zhipu claude code | 4.8 | 6.7 | 7 |
| `/claude-code` | mastering claude code in 30 minutes boris cherny | 4.6 | 5.3 | 8 |
| `/agentic-handbook` | agentic ai handbook | 5.5 | 7.2 | 8 |
| `/claude-code` | claude code pound sign | 5.0 | Not in the data | 9 |
| `/claude-zhipu` | zhipu cli | 3.4 | 3.2 | 4 |
| `/berghain` | berghain challenge | 5.1 | 9.7 | 4 |
| `/looper-article` | looper ai | 10.2 | 16.1 | Not in the top 20 |
| (query row only) | claude code lxc | 7.8 | 9.0 | Not in the top 10 |
| (query row only) | claude code in vm | 10.2 | Not in the data | Not in the top 10 |

  The live rank is one measurement on desktop. Read the direction, not the exact numbers. Search Console shows about 30% of the impressions in its query rows.
- **The estimate of 1,500 clicks is optimistic.** It assumes a CTR of 4% at positions 1 to 3. An AI Overview (the generated answer at the top of Google) appears on 23 of the 24 checked SERPs. It starts at position 4 or above on 22 of them. Fewer clicks reach the normal results. **Update with the live data:** the same method on the last 90 days gives about 180 clicks per quarter, because the impressions of these pages fell.
- **One AI Overview cites the site.** The answer for "mastering claude code in 30 minutes boris cherny" lists `/claude-code` 5 times as a reference.
- **Clicks from the AI features of Google grow.** AI Overviews and AI Mode brought 1 click in the last 8 days of September, 5 in October, 13 in November, and 15 in the first 21 days of December. That is 29% of the clicks of December. `/claude-code` gets 22 of its 65 clicks from the AI features.
- **New posts on new tools bring traffic.** `/qwen4-pi` (published 2026-12-08) brought 868 impressions and 17 clicks in 2 weeks. `/about` grew from 7 to 16 clicks.
- **`/berghain` lost its main query.** "berghain challenge" brought 140 impressions at position 4.5 and 13 clicks in late 2025. It brings 3 impressions at position 9.7 today. The page ranks 17 to 26 for "berghain sim", "berghain simulator", and "berghain simulation". Google indexes it only at `/berghain/`.
- **New opportunity for `/berghain`.** Labs sees the page at rank 28 for "berghain simulation" (1,000 searches per month). Add an H2 with a direct answer.

#### Critical Phase 0 prerequisite (do BEFORE the boosts)

**Resolved 2026-12-24: the host split is fixed.** `https://nibzard.com` returns 308 to `https://www.nibzard.com/`. The canonical host is `www.nibzard.com`, which is the opposite of the suggestion below. Do not add the redirect below. **A new prerequisite replaces it: the trailing slash split.** Each post is reachable at 2 URLs, and each form declares itself as canonical. Google showed `/claude-zhipu/` with a slash for 13,527 impressions in the May snapshot. The sitemap lists `/claude-zhipu` without a slash. Fix this first. See Phase 0, item "Trailing slash". **Live Search Console, 2026-12-24, confirms the split:** Google indexes 10 posts only at the form with a slash, and `/claude-zhipu` changed form 2 times in 2026. **Fixed later on 2026-12-24, committed on `main`:** `src/middleware.ts` returns a 308 redirect from the form with a slash of each page that renders on demand.

**`www.nibzard.com` vs `nibzard.com` split.** GSC data shows multiple URLs appearing twice — once as `www.nibzard.com/claude-zhipu/` (51 clicks, 13,527 imp, pos 6.9) and once as `nibzard.com/claude-zhipu/` (0 clicks, 270 imp, pos 9.1). **Google is splitting authority between the two hostnames.** Until this is fixed, striking-distance work is leaking value. **Fix:** verify both versions in GSC, pick one as canonical (suggest non-www, more common in dev tooling), and redirect the other with a 301 in `vercel.json`:

```json
{
  "redirects": [
    { "source": "/(.*)", "has": [{"type": "host", "value": "www.nibzard.com"}], "destination": "https://nibzard.com/$1", "permanent": true }
  ]
}
```

#### The boost backlog (sorted by clicks-on-the-table, top 12)

Methodology: current clicks vs estimated clicks at pos 1-3 (assuming 4% CTR top-3). "Lost" = unrealized clicks per quarter.

**Update 2026-12-24: the table keeps the numbers of the May snapshot.** Live Search Console data for the last 90 days (2026-09-23 to 2026-12-21). Each cell shows clicks, impressions, and position:

| Page | Spring 2026 | Last 90 days |
|------|-------------|--------------|
| `/claude-zhipu` | 47 / 13,425 / 6.9 | 6 / 973 / 12.5 |
| `/claude-code` | 127 / 9,466 / 7.5 | 65 / 2,915 / 7.3 |
| `/ssh-tunnel-cloudflare` | 39 / 6,789 / 8.5 | 5 / 561 / 9.8 |
| `/x-grok-algorithm` | 2 / 2,476 / 7.0 | Not in the Google index |
| `/agentic-handbook` | 103 / 4,885 / 6.5 | 9 / 295 / 11.1 |
| `/berghain` | 13 / 2,232 / 7.9 | 1 / 399 / 12.6 |
| `/ampcode` | 2 / 1,190 / 9.5 | 1 / 262 / 8.2 |
| `/looper-article` | 12 / 1,318 / 7.7 | 1 / 225 / 13.0 |
| `/dotfiles` | 22 / 1,522 / 10.8 | 14 / 611 / 13.0 |
| `/projects` | 4 / 845 / 5.6 | 1 / 189 / 14.6 |
| `/log` | 1 / 555 / 5.7 | No data |
| `/about` | 7 / 368 / 4.7 | 16 / 984 / 5.7 |

| Page | Top query | Pos | Impr | CTR | Lost | Suggested boost |
|------|-----------|-----|------|-----|------|----------------|
| `/claude-zhipu/` | zhipu claude code | 6.9 | 13,527 | 0.4% | **~490** | Rewrite title — CTR is 1/10 of normal. Likely competing with a featured snippet or stronger result. Try title: "Zhipu GLM via Claude Code — setup, gotchas, and what works (2026)". Add a TL;DR table. Verify schema. |
| `/claude-code` | mastering claude code | 7.5 | 9,412 | 1.3% | ~250 | Multiple queries hitting this (Boris Cherny talk-related). Add an H2 with exact phrase "Mastering Claude Code in 30 minutes (Boris Cherny)" if relevant, plus FAQ entries on the top 5 specific questions. Add internal links from `/log/unified-skills` and `/log/theloop`. |
| `/ssh-tunnel-cloudflare` | ssh tunnel cloudflare | 8.6 | 6,814 | 0.6% | ~235 | Title + meta likely too generic. Try: "SSH Tunneling via Cloudflare Tunnels — the 2026 setup that actually works". Add a code block at top (people skim for the command). |
| `/x-grok-algorithm` | x grok algorithm | 7.0 | 2,422 | **0.1%** | ~95 | **Disaster CTR — 2 clicks on 2,422 imp.** Title/meta failing entirely. Rewrite both. Try: "X's Grok Algorithm: how the January 2026 rewrite works (full breakdown)". Add a date in title — algorithm queries want freshness. |
| `/agentic-handbook` | agentic ai handbook | 6.5 | 4,896 | 2.1% | ~91 | Already converting. Add author markup, ratings/social proof, and an H2 for "is it free / where to read it" (queries suggest informational intent). |
| `/berghain/` | berghain challenge | 7.9 | 2,223 | 0.6% | ~76 | Multiple Berghain queries — game / challenge / listen labs. Audience is broader than expected. Add an H2 "What is the Berghain challenge?" with a 100-word direct answer, then your detailed take below. |
| `/ampcode` | ampcode | 9.5 | 1,152 | 0.2% | ~44 | Audit what people expect from this query — probably the AmpCode tool. Make sure post title contains "AmpCode" prominently. |
| `/looper-article` | looper ai | 10.2 | 1,254 | 1.0% | ~38 | Add FAQ schema. Title might need year ("Looper: my autonomous coding system (2026)"). |
| `/dotfiles/` | nibzard dotfiles | 10.8 | 1,495 | 1.5% | ~38 | Lower-priority pos 10+ ranks. Add internal links from `/about` and `/projects`. |
| `/projects` | nikola balic projects | 5.6 | 840 | 0.5% | ~30 | Title should include "Nikola Balić" — brand search behavior. Add a recent-projects block at the top (right now it may be stale-looking). |
| `/log` | nikola balic blog | 5.7 | 555 | 0.2% | ~21 | Add H1 "Nikola Balić's blog — AI engineering, agents, growth". Surface 3 most-recent + 3 most-popular posts above the fold. |
| `/about` | nikola balic about | 4.7 | 369 | 1.9% | ~9 | Already near top-3. Tighten the lede to win the snippet — "Nikola Balić builds AI systems and writes about what works in production." First 160 chars should be punchy. |

**Brand-name issue worth noting:** "nikola balic" search puts nibzard.com at pos 9.6 (83 imp, 7.2% CTR). Someone else with the same name is outranking you on your own name. Add structured Person schema to homepage with name variations (already done on /bio per audit). Build a few external citations (LinkedIn About link to nibzard, X bio link, GitHub bio link — all already there per about.astro). Should self-correct over 4-6 weeks. **Update 2026-12-24:** it did. "nikola balic" now brings 198 impressions at position 5.5, with 7 clicks. `/about` gets 181 of these impressions at position 5.2.

#### High-CTR-anomaly queries (already converting, just need a small push)

Different category — these are **already converting well at striking-distance positions**. Easiest wins.

| Query | Page (likely) | Pos | CTR | Action |
|-------|---------------|-----|-----|--------|
| awesome agentic ai | `/awesome-agentic-patterns`? | 6.7 | 5.6% | Add 2 internal links to this page from related log posts |
| awesome agentic | same | 7.3 | 7.5% | Same boost lifts both queries |
| nibzard awesome agentic patterns | same | 2.0 | 6.0% | Already top-3; just keep it indexed |
| agentic ai handbook | `/agentic-handbook` | 5.4 | 4.4% | Already covered in main backlog |
| nikola balic | `/about` or `/` | 9.6 | 7.2% | Brand-name fix per above |

**Correction 2026-12-24.** The page column of this table was a guess. `/awesome-agentic-patterns` is not a page of `nibzard.com`. The URL returns 404. The asset that ranks is the GitHub repository `nibzard/awesome-agentic-patterns`. It ranks 1 for "awesome agentic patterns" and 2 for "awesome agentic ai" (live, desktop, US). The AI Overviews for "awesome agentic ai" and "ai agent patterns" cite the repository. "Add 2 internal links to this page" is not possible. Link to the repository from related log posts instead.
Brand search: `/about` now ranks 3 for "nikola balic". The homepage ranks 17. In May, the site average was 9.6.

#### Action sequence

**Update 2026-12-24:** Step 1 is done, and its replacement is the trailing slash fix. GSC access works since 2026-12-24. The slash fix is live since the same day. Start the boosts.

1. **Fix www vs non-www redirect first** (Phase 0 prerequisite — without this, boosts leak value) — **done by 2026-12-24.** Replace it with the trailing slash fix in Phase 0. That fix is live since 2026-12-24.
2. **Pick 3 highest-leverage pages** for the first boost session: `/claude-zhipu/`, `/claude-code`, `/x-grok-algorithm`. Together: ~835 clicks/quarter on the table. **Update 2026-12-24:** `/x-grok-algorithm` is not in the Google index today. Bring it back first (Phase 0). Then boost `/claude-code` (65 clicks on 2,915 impressions), `/claude-zhipu` (position 12.5), and `/ssh-tunnel-cloudflare` (position 9.8).
3. **Per page, 30-60 min**: rewrite title + meta description, add a TL;DR or H2 matching the top query, verify schema. Don't do anything else (surgical edits only — wholesale rewrites lose existing ranking signal).
4. **Wait 2-4 weeks** for re-indexing + rank stabilization. Track position changes in GSC.
5. **Re-export GSC** and update this section. Repeat.

Re-pull cadence: every 4-6 weeks on a content site this active.

---

## Keyword research snapshot

### Recipe A — Domain Rating
- **STUBBED** — see roadmap header. Hobby-tier Steel hit Cloudflare CAPTCHA on Ahrefs Free; Ubersuggest gates results behind sign-in. Pull real DR via Niko's existing Ahrefs access or Open PageRank free API key.
- **Update 2026-12-24:** still stubbed for Ahrefs. DataForSEO gives a proxy: rank 37 of 100 for `nibzard.com`. The site has 1,498 backlinks from 233 referring domains (224 main domains). No referring domain has a rank above 28. The domain with the highest rank is agentic-patterns.com (rank 28, 158 links from 146 pages). The spam score is 3 of 100. DataForSEO counts 23 pages with an error status. Its summary shows 0 broken backlinks, and 2 pulls with the filter `is_broken` returned 0 backlinks. So no backlink points to a broken page, and no redirect can recover a link.

### Recipe B — Competitor reverse-lookup
- **N/A** — personal blog, no SaaS competitors. See `.seo/brand.md` "Competitors" section for the comparable-blogs list (Simon Willison, Eugene Yan, Lilian Weng, Latent.Space, Hamel Husain).

### Recipe C — Topic cluster discovery (Google Autocomplete, real)

Pulled live via `suggestqueries.google.com` on 2026-05-13. Top suggestions per seed:

- **"multi-agent orchestration"** → patterns, frameworks, system, platform, **claude**, copilot studio, github
- **"claude code skills"** → marketplace, github, examples, repo, library, directory, folder
- **"ai agent patterns"** → github, anthropic, book, google, react, **design patterns**, **architecture patterns**
- **"ai engineering production"** → polluted by manufacturing-context results; pivot to "ai engineering patterns" or "ai engineering blog" as future seeds
- **"agent loop"** → diagram, ai, **claude**, **claude code**, **architecture**, anthropic, design
- **"ai startup moat"** → mostly informational ("most profitable", "most successful"); not a strong commercial-intent target

**Implication:** the cluster names should align with what people actually search. Use "patterns" and "architecture" and "design" as anchor words in pillar URLs/titles. "claude code skills" autocomplete strongly suggests there's a real audience searching for what Niko already writes about.

**Update 2026-12-24: autocomplete shows what people type, not how many.** Search volume adds the missing dimension. "claude code skills" fell 91% from its March 2026 peak (27,100) to November 2026 (2,400). In May 2026, it had 12,100 searches. "multi-agent orchestration" grew from 390 (December 2025) to 1,600 (November 2026). Check volume next to autocomplete before you pick a pillar.

### Recipe D — Comparison volume
- **N/A** — personal blog has no comparison-purchase intent.

### Recipe E — Striking distance (GSC pos 5-20)
- **Active.** Analyzed 2026-05-13 from `.seo/gsc-snapshots/2026-05-13/`. **30 striking-distance queries** with impressions ≥30; **12 pages with ≥100 impressions** account for an estimated 1,500 clicks/quarter on the table. See Phase tracker → "Ongoing — Striking-distance boosts" for the full backlog.
- **Update 2026-12-24:** the live GSC connection works. A read-only service account reads the property through the pass entry `seo/nibzard-analytics-service-account`. The last 90 days (2026-09-23 to 2026-12-21) have 165 clicks, 10,412 impressions, a CTR of 1.6%, and position 9.3. The same method as in May gives about 180 clicks per quarter. A DataForSEO Labs substitute found only 8 keywords in the US top 100. Labs is a floor for a small site. It is not a substitute for GSC. Best Labs ranks: 6 for "crush agent" (`/ai-coding-agents/`), 14 for "berghain definition", 28 for "berghain simulation" (`/berghain/`, 1,000 searches per month).

---

## Technical foundations findings

From `scripts/tech_audit.py` run on 2026-05-13 against https://nibzard.com:

| Check | Status | Detail |
|---|---|---|
| robots.txt | PASS | references sitemap |
| sitemap.xml | PASS | found at /sitemap-index.xml |
| HTTPS redirect | FAIL (likely script false positive) | needs manual verification |
| Homepage title | PASS | 14 chars, "nibzard - Home" |
| Meta description | WARN | 41 chars (under 140) |
| Canonical | PASS | self-referencing |
| Mobile viewport | PASS | width=device-width |
| H1 | **FAIL** | no `<h1>` on homepage (real issue) |
| Schema | PASS | WebSite, Person |
| OG tags | WARN | og:description missing |

**Phase 0 items derived from this audit** are listed at the top of the Phase tracker.

**Re-checked 2026-12-24** with a DataForSEO crawl of 300 pages and a script on the head tags of the 238 sitemap URLs:

| Check | Status on 2026-12-24 | Detail |
|---|---|---|
| HTTPS redirect | PASS | `http://nibzard.com` returns 308 to `https://nibzard.com/` |
| Redirect hops | WARN, fixed later on 2026-12-24 | a request to `http://nibzard.com` needed 2 redirects (HTTPS, then `www`). A redirect rule at Cloudflare makes it 1 |
| Hostname | PASS | `nibzard.com` returns 308 to `www.nibzard.com` |
| Homepage title | PASS | "Nikola Balić — Tools for agents. Notes for humans." |
| Homepage description | WARN | 112 characters |
| Homepage H1 | PASS | "Tools for agents. Notes for humans." |
| Canonical | **FAIL** for posts | the slash form and the form without a slash each declare themselves as canonical (92 posts) |
| Sitemap | **FAIL** | 56% of the 238 URLs are tag URLs; 4 utility pages are included |
| Sitemap in Search Console | **FAIL** | Search Console lists only `sitemap-0.xml`, last downloaded 2025-10-01. `sitemap-articles.xml` was never submitted |
| Google index | **FAIL** | 22 of the 92 public posts are not indexed (URL Inspection of 184 URLs) |
| Post URL form in the index | **FAIL** | 10 posts are indexed only at the form with a slash, and 60 only at the form without a slash |
| Broken links | PASS | 0 broken links, 0 broken resources |
| Redirect chains | PASS | 0 |
| Non-indexable pages | PASS | 0 |
| Post schema | PASS | BlogPosting and BreadcrumbList on all 92 posts |
| Post titles | WARN | 46 of 92 titles are longer than 60 characters |
| Crawl score | PASS | on-page score 94.26 of 100 |

**The state after the fixes, 2026-12-24. The fixes are committed on `main` and live.** I measured the live site on the same day: all 130 sitemap URLs return status 200, and each one has 1 title of 60 characters or fewer, exactly 1 description, 1 H1 tag, and a canonical URL that equals the sitemap URL.

| Check | State after the fixes | Detail |
|---|---|---|
| Canonical | Fixed for pages that render on demand | the form with a slash returns 308 |
| Sitemap | Fixed | 130 URLs in 3 files: 10 pages, 28 tag pages, and 92 posts |
| Sitemap in Search Console | Submitted by Niko | Search Console read 238 URLs from the old files on 2026-12-24. The 3 new files are live since 2026-12-24. Google reads them at its next download |
| Redirect hops | Fixed | `http://nibzard.com/<path>` returns 308 to `https://www.nibzard.com/<path>` in 1 redirect. The rule at Cloudflare is "HTTP apex to HTTPS www in one redirect" in the phase `http_request_dynamic_redirect`, and the zone is not in the repository. The rule skips `/.well-known/`, because Vercel must answer the certificate challenge there |
| Post titles | Fixed | 0 static pages of the build have a title longer than 60 characters |
| Tag pages | Improved | each tag page has the title "Articles on <tag>" and a description with the titles of the newest articles |
| Non-indexable pages | Changed by design | the 4 utility pages have `noindex, follow` |
| Links to drafts | Fixed | 8 links removed. A crawl of the build found 0 dead links |
| Google index | Partly fixed | each of the 22 posts has a link from another public post |

---

## Off-page checklist

See `references/off-page.md` for the full playbook. Personal-blog adaptation:

- [x] Sitemap exists at `/sitemap-index.xml` (Astro sitemap integration is wired)
- [ ] Submit sitemap to Google Search Console + Bing Webmaster Tools — **2026-12-24:** Search Console is done. Niko submitted `https://www.nibzard.com/sitemap-index.xml`, and Google downloaded it on the same day. Bing Webmaster Tools is open.
- [ ] Brand citations: nibzard.com is already linked from Niko's other profiles (about.astro shows X, GitHub, LinkedIn). Add Substack, dev.to, HackerNoon profile bio links if applicable.
- [ ] Strategic outreach (Phase 4 dependency): once a pillar ships, reach out to one of the comparable-blog authors (Simon Willison, Eugene Yan, etc.) — not for a link beg, but with a relevant data point that complements something they're writing about. 1-2 of these per quarter is plenty.
- [ ] Consider repurposing top log posts as guest posts on dev.to / HackerNoon / Medium with canonical link back to nibzard.com (passes SEO juice without losing the readership).
- [x] **2026-12-24:** broken pages with backlinks. No backlink points to a broken page (2 DataForSEO pulls), so no redirect was necessary. 6 old paths return 301 since 2026-12-24.
- [ ] **2026-12-24:** get links from domains with a rank above 30. No current referring domain is above rank 28 (DataForSEO scale, 0 to 100).

---

## What this skill did and didn't do (dogfood notes for the skill itself)

**Worked well:**
- Stack detection (Astro 5) — clean
- Brand context inference from README + about/bio pages — produced a coherent `.seo/brand.md` without `AskUserQuestion`, all inferences tagged `[INFERRED]`
- Google Autocomplete (Recipe C) — no auth, no browser, real signal
- `scripts/tech_audit.py` — surfaced **real** issues (missing H1, short meta description, missing og:description). This is the script earning its keep.
- Personal-blog adaptation handled gracefully — the skill correctly identified that Phase 1/2 don't apply, instead of force-fitting them

**Hit real-world limits:**
- **Recipe A (DR) blocked by Cloudflare CAPTCHA** under hobby-tier Steel. Marked STUBBED per skill's "never fabricate" rule. Recommendation: Niko has Ahrefs access from past work; pull DR manually, or use Open PageRank free API.
- **Recipe B and D** correctly skipped as N/A for a personal blog.
- **Recipe E (striking-distance)** correctly deferred — depends on GSC connection. **Update 2026-12-24:** the GSC connection works, and Recipe E ran with live data.

**Surfaced skill limitations (worth filing for iteration 3):**
- `link_audit.py` treats every `.astro` file as a routable URL → many false-positive orphan reports for components/layouts. Fix: scope orphan detection to `src/pages/` and `src/content/` only.
- `tech_audit.py`'s HTTPS check uses `urllib` which doesn't follow Vercel-style edge redirects accurately. Either improve the check, or label the WARN clearly as "verify manually."
- Skill doesn't have a "personal blog" mode in references/methodology.md. The adaptation here was inferred. Worth adding a personal-blog playbook (or a "non-SaaS" branch in methodology).

---

## Next steps for Niko

**List of 2026-12-24, updated after the fixes.** It replaces the list of 2026-05-13 below. The fixes that need only the repository are committed on `main` and live since 2026-12-24, in the commits `1c4a6b3` to `0f7a5b8`. The audit report `nibzard.com-seo-audit-2026-12-24.md` lists each change and has the full table of the next actions with effort estimates. That report is in the working directory of the audit machine and is not in git.

1. **Confirm the sitemap in Search Console** — Niko submitted `https://www.nibzard.com/sitemap-index.xml` on 2026-12-24. Search Console downloaded it on the same day and read 238 URLs from the 2 old files. The live index has 3 files with 130 URLs since 2026-12-24: 10 pages, 28 tag pages, and 92 posts. Confirm that Search Console reads 130 URLs at its next download. 2 minutes.
2. **Bring the 22 unindexed posts back into the Google index** — each of them has a link from another public post now. Update each post, request indexing in the browser, and merge or expand the 6 short posts. 4 hours. Quick win.
3. **Decide on the featured posts of the homepage** — `featured: true` on `/claude-code` and `/claude-zhipu` puts the 2 posts with the most impressions on the homepage. The homepage links to 3 posts today. 2 minutes. This is an editorial decision.
4. **Decide on the 7 drafts that public pages referred to** — publish or rewrite them: `/scaffolding-tax`, `/yolo-agents`, `/self-healing-agents`, `/christmas-moment`, `/after-code`, `/agent-checks`, and `/4-minutes-to-book`. A draft returns status 404, so 8 links to these drafts are removed. The git history has them.
5. **Commit the pass entry in the dotfiles repository** — `seo/nibzard-analytics-service-account` is an untracked file there. 2 minutes.
6. **Ship the multi-agent orchestration pillar first** — then the agent loop pillar, with the design patterns content as a section. Move the Claude Code skills pillar to the third position. 1 to 2 weeks for each pillar.
7. **Keep a publishing rhythm** — the traffic fell after the publishing rate fell in April 2026. A new post on a new tool brings traffic for a short time (`/qwen4-pi`: 868 impressions in 2 weeks). Publish one post on a new tool each month, and keep `/claude-code` up to date, because it brings 39% of the clicks. Structural.

<details>
<summary>List of 2026-05-13 (superseded, kept for history)</summary>

In order of priority:

1. **Fix Phase 0 items** — especially the missing H1 and short meta description on the homepage. 30-60 minutes of work, immediate SEO benefit. **Done by 2026-12-24, except the description length (112 characters).**
2. **Run broken-link cleanup** — `link_audit.py --broken-only` and fix the 101 broken links. Half-day of work. **Done by 2026-12-24: 0 broken links.**
3. **Pull real DR** — paste it into the roadmap header. **Still open. A proxy is available: DataForSEO rank 37.**
4. **Connect GSC** — single highest unlock for ongoing work. Even before pillars ship, current posts will reveal striking-distance opportunities. **Done 2026-12-24.**
5. **Pick the first pillar** — recommend `/playbooks/claude-code-skills` (autocomplete signal is strong + Niko has the most-recent material to cluster around). Single pillar in 1-2 weeks, then re-evaluate before starting the next. **Superseded: orchestration first, because the demand for "claude code skills" fell 91% from its peak.**

</details>
