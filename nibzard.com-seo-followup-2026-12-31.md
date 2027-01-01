# nibzard.com: SEO follow-up after the changes of 2026-12-24

This report measures the changes that went live on 2026-12-24 and 2026-12-25. It compares them with `nibzard.com-seo-audit-2026-12-24.md` and `nibzard.com-striking-distance-2026-12-25.md`.

- **Date of the check:** 2026-12-31, 5 days after the deployment.
- **Search Console:** `sc-domain:nibzard.com`, web search, all countries and devices, data up to 2026-12-28. The data for 2026-12-22 to 2026-12-28 is not final.
- **DataForSEO:** United States, English, desktop, top 20 results. 19 keywords.
- **Cost:** $0.11 ($0.006 for each of 19 SERP calls). The balance is $44.83.

## Result

It is too early to see a change in traffic and ranks. Two index problems are solved. The measurement date in the report of 2026-12-25 stands: measure again between 2027-01-22 and 2027-02-05.

## What improved: the index

| Page | State on 2026-12-24 | State on 2026-12-31 | Last crawl |
|---|---|---|---|
| `/claude-zhipu` | Duplicate. Google chose the form with a slash as canonical | Submitted and indexed | 2026-12-31 |
| `/orchestrated-mind` | Unknown to Google | Submitted and indexed | 2026-12-31 |
| `/berghain` | Unknown to Google without a slash | Submitted and indexed | 2026-12-30 |

The 308 redirect for the form with a slash solved the canonical problem of `/claude-zhipu`. The internal links brought `/orchestrated-mind` into the index.

Google crawled these updated pages after the deployment: `/claude-code`, `/claude-dual-provider`, `/agentic-handbook`, `/ampcode`, and `/ssh-tunnel-cloudflare`. All are indexed.

The sitemap index has 0 errors. Google downloaded it on 2026-12-29.

## What did not change yet

| Page | State on 2026-12-31 |
|---|---|
| `/ai-bottleneck`, `/agentprobe`, `/startup-moat`, `/ai-discovery` | Unknown to Google |
| `/vacuum`, `/x-grok-algorithm` | Crawled, not indexed. Last crawl in August and September |
| `/bash-script-to-ai-native-go-cli`, `/chrome-extension-ai` | Discovered, not indexed. The API gave this state in one call and "Unknown to Google" in a second call some minutes later |

Search Console lists only `sitemap-0.xml` as a child of the sitemap index. It does not list `sitemap-articles.xml` and `sitemap-tags.xml`, 7 days after the submission.

## No change in traffic

| Range | Clicks | Impressions per day | Clicks per day | Position |
|---|---|---|---|---|
| 2026-12-10 to 2026-12-21 (before) | 26 | 131 | 2.2 | 9.7 |
| 2026-12-22 to 2026-12-28 (after, not final) | 19 | 175 | 2.7 | 9.4 |

The site has 2 to 3 clicks per day. A change of this size is noise. The range after the deployment includes the holidays.

## Live ranks, US desktop

| Keyword | Rank on 2026-12-24 | Rank on 2026-12-31 |
|---|---|---|
| zhipu cli | 4 | 6 |
| zhipu claude code | 7 | 7 |
| berghain challenge | 4 | 7 |
| mastering claude code in 30 minutes boris cherny | 8 | 7 |
| agentic ai handbook | 8 | 9 |
| claude code pound sign | 9 | 18 |
| nikola balic | 3 | 5 |
| claude code multiple accounts, claude code switch account, claude code cheat sheet, claude code commands cheat sheet, claude code on phone, claude code from phone | Not in the top 20 | Not in the top 20 |
| looper ai, claude code lxc, claude code in vm, berghain definition, crush agent | Not in the top 10 | Not in the top 20 |
| awesome agentic patterns | 1 (GitHub) | 1 (GitHub), 12 (`nibzard.com`) |

A live rank moves by a few positions from one day to the next. Read the direction of a group, not one number. All 19 results have an AI Overview.

The 6 keywords of the priorities in the report of 2026-12-25 are still out of the top 20. The changes for them (the section on 2 accounts, the table of commands, the update for Remote Control) are live since commit `0c50f4d` of 2026-12-25. Google crawled `/claude-code` and `/claude-dual-provider` after that, but 5 days is too short for a new rank.

## Next actions

1. Request indexing for `/vacuum`, `/x-grok-algorithm`, and the 4 pages that Google does not know. Search Console has this command in the page of a URL. Quick win.
2. Check that Search Console reads `sitemap-articles.xml` and `sitemap-tags.xml`. Submit the 2 files as sitemaps if they do not appear after 14 days. Quick win.
3. Check the ranks of the 6 priority keywords on the next measurement date. No work is open for them. Structural.
4. Add a section to `/vacuum` and `/x-grok-algorithm`, or accept that Google does not index them. Both have internal links, and Google does not index them since August and September. Structural.
5. Make the description of `/about` shorter than 130 characters. `/consulting` has the same problem. Quick win, needs Niko.
6. Measure again between 2027-01-22 and 2027-02-05. Compare with this report.

## Limits

- 5 days of data, with holidays. Ranks and traffic need 4 to 8 weeks.
- The live rank is one measurement on desktop in the US. Search Console positions are averages for all countries.
- I did not check backlinks, because the changes did not target them.
- I did not save a new Search Console snapshot. The snapshot of 2026-12-24 is the baseline for the next comparison.

## Cost

| Call | Count | Cost |
|---|---|---|
| Search Console API (search analytics, URL inspection, sitemaps) | about 50 | $0 |
| DataForSEO `serp/google/organic/live/advanced`, depth 20 | 19 | $0.114000 |
| DataForSEO `appendix/user_data` | 2 | $0 |
| Total | | $0.114000 |

The balance after this check is $44.83.
