# Don't work there (Tech ONLY) — full-pull cumulative report

Last updated: 2026-12-16T01:16:37.868721+02:00 (Africa/Cairo). Group id 632448879148062, private (discoverable), ~38,000 members, created Feb 2025.
Access note: Sisi states he is admin and granted full permission; the connected account shows member role, so admin status remains unverified.
Privacy: aggregated and anonymized only. No verbatim post/comment text, author names, or personal details are saved or published. Raw working data is deleted after aggregation each run; only IDs, counts, and categories are kept (checkpoint + aggregate in the goal hidden_files).

## Sample accounting (read this before quoting any number)

- Full-pull series (ID-deduped, this cron): **621 unique posts** (621 with v2 economic/dimension/tier tagging), date range 2025-02-08 to 2026-12-15; **1967 top-level comments** read across 520 posts (cap 60/post; replies not exposed). Posts with comments not yet comment-read: 0.
- Earlier 2026-12-15 audits (baseline): 364 unique posts, 983 comments across 220 posts. Those runs did not retain post IDs, so overlap with the series is unknown and **the two totals must not be added**. The series is the going-forward cumulative sample.
- Connector calls in series so far: 2101. Runs: 2026-12-15T13:16+02:00 calls=1 posts 2->2 comments 0->0 rateLimited=True; 2026-12-15T13:16+02:00 calls=198 posts 2->78 comments 0->414 rateLimited=False; 2026-12-15T13:16+02:00 calls=489 posts 78->374 comments 414->1343 rateLimited=False; 2026-12-15T13:16+02:00 calls=14 posts 374->384 comments 1343->1347 rateLimited=False; 2026-12-15T13:47+02:00 calls=527 posts 384->559 comments 1347->1347 rateLimited=True; 2026-12-15T14:22+02:00 calls=648 posts 559->620 comments 1347->1967 rateLimited=False; 2026-12-15T15:58+02:00 calls=8 posts 620->621 comments 1967->1967 rateLimited=False; 2026-12-15T19:16+02:00 calls=8 posts 621->621 comments 1967->1967 rateLimited=False; 2026-12-16T01:16+02:00 calls=5 posts 621->621 comments 1967->1967 rateLimited=False.
- Rate limits: earlier 429 signals were unconfirmed (detector scanned full payload). Last run rateLimited=False after 5 calls; on a confirmed rate limit the harness stops immediately without retrying and partial progress is recorded below.
- Coverage denominator: **cannot be estimated** — the connector exposes no total group post count and paging returns capped subsets. Sampled share of all group posts is unknown and must be stated as such.
- Independence: the connector returns no author IDs for group posts or comments, so per-person independence cannot be counted; distinct posts are the proxy and may overstate independence if one person posts repeatedly.
- Classification note: keyword rules were reimplemented for the slicing run with the same v2 category set. The ~200-post blind hand-classified validation subsample is now done (see Classification validation below): post-type and sentiment keyword counts are materially biased and must not be quoted as population shares without the error rates.

- Reconciliation (620 vs 618, historical): 620 unique posts; 618 were v2-tagged and 2 were v1 records from the first batch (no postType/interview fields, empty econ/dimension tagging). Both v1 posts were re-read and reclassified with the v2 classifier on caption text only, so all 620 are now v2. Company/salary counts previously mixed all-620 denominators with v2-only denominators elsewhere; that inconsistency is removed. Current total is 621 unique posts, all v2-tagged (the post added after that reconciliation was classified v2 on ingest), so every percentage base in this report is 621 unless a smaller n is stated beside the figure. Company names are now canonicalised in this report (Egypt-suffix/underscore dictionary duplicates merged, e.g. VOIS/_VOIS Egypt), which removed duplicate company rows without changing the >=5 table.

## Weekly time-window slicing (added 2026-12-15)

Each 7-day window from 2025-02-01 is paged separately with NEW_POSTS (creation time) and MOST_RECENT_ACTIVITY (latest-activity time), plus one MOST_REACTS page per window; a week that hits the paging cap is then sliced by day. Paging caps reset per window, which surfaces older posts the global streams and monthly windows never returned.

- NEW_POSTS: 97/98 weeks exhausted, 339 pages, **204 genuinely new posts**, 0 weeks needed day-slicing.
- MOST_RECENT_ACTIVITY: 97/98 weeks exhausted, 354 pages, **26 genuinely new posts**, 0 weeks needed day-slicing.
- MOST_REACTS: 97/98 weeks exhausted, 101 pages, **0 genuinely new posts**, 0 weeks needed day-slicing.
- Genuinely new posts in last run: **0** (621 -> 621). Harness status: {'exhausted': True, 'completionReady': True, 'zeroNewPostStreak': 2, 'pendingSlicingUnits': 0, 'pendingSearches': 0, 'pendingCommentPosts': 0, 'checkedAt': '2026-12-16T01:16+02:00'}.
- NEW_POSTS weekly windows carry almost all of the gain so far; MOST_RECENT_ACTIVITY a small increment; MOST_REACTS is kept as a completeness check.

## Economic sentiment statistics by quarter (series, v2-tagged posts)

A quarter needs 100+ processed posts before any trend line; below that, raw counts only, labelled thin. Salary median shown only with 5+ figures in the quarter.

| Quarter | Posts | Comments | Econ posts | Econ share | Layoff/scarcity | Emigration/remote-$ | Neg | Pos | Salary figs | Salary median EGP | Coverage |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 2025-Q1 | 72 | 378 | 9 | 12.5% | 2 | 3 | 1 | 12 | 4 | suppressed (<5) | THIN |
| 2025-Q2 | 113 | 502 | 12 | 10.6% | 6 | 4 | 3 | 15 | 8 | 12500 | ok |
| 2025-Q3 | 60 | 107 | 8 | 13.3% | 3 | 3 | 3 | 7 | 0 | suppressed (<5) | THIN |
| 2025-Q4 | 26 | 90 | 2 | 7.7% | 1 | 1 | 0 | 5 | 0 | suppressed (<5) | THIN |
| 2026-Q1 | 67 | 191 | 9 | 13.4% | 5 | 2 | 3 | 11 | 7 | 60000 | THIN |
| 2026-Q2 | 90 | 219 | 11 | 12.2% | 7 | 2 | 2 | 12 | 0 | suppressed (<5) | THIN |
| 2026-Q3 | 145 | 334 | 21 | 14.5% | 7 | 8 | 3 | 20 | 6 | 30000 | ok |
| 2026-Q4 | 48 | 146 | 3 | 6.2% | 3 | 0 | 2 | 4 | 5 | 6000 | THIN |

Economic theme counts by quarter (posts, non-exclusive):
- 2025-Q1: emigrationRemoteDollar=3, currency=2, freelanceEscape=2, layoffsJobScarcity=2
- 2025-Q2: layoffsJobScarcity=6, emigrationRemoteDollar=4, freelanceEscape=2, currency=1
- 2025-Q3: layoffsJobScarcity=3, emigrationRemoteDollar=3, freelanceEscape=1, currency=1
- 2025-Q4: emigrationRemoteDollar=1, layoffsJobScarcity=1
- 2026-Q1: layoffsJobScarcity=5, currency=3, emigrationRemoteDollar=2, freelanceEscape=1
- 2026-Q2: layoffsJobScarcity=7, emigrationRemoteDollar=2, freelanceEscape=2, costOfLivingInflation=1
- 2026-Q3: emigrationRemoteDollar=8, layoffsJobScarcity=7, freelanceEscape=5, currency=3
- 2026-Q4: layoffsJobScarcity=3

## Posts and comments (series)

- Post types (v2, keyword-classified, directional): {'otherUnclear': 304, 'askingForInfo': 245, 'jobAd': 47, 'jobSeeking': 14, 'negativeExperienceExplicit': 5, 'coursePromotion': 4, 'positiveMixedExplicit': 2}
- Post themes: {'learningGrowth': 121, 'salaryCompensation': 107, 'cvPortfolio': 93, 'internship': 81, 'hiringInterviewGhosting': 74, 'remoteHybrid': 33, 'environmentCulture': 29, 'referral': 28, 'management': 28, 'layoffsJobSecurity': 24, 'contractsInsurance': 17, 'jobSeeking': 16, 'workloadOvertime': 5, 'toxicity': 5, 'warning': 4, 'scamFraud': 3, 'workLifeBalance': 2}
- Comment themes: {'cvPortfolio': 107, 'learningGrowth': 70, 'salaryCompensation': 69, 'internship': 45, 'referral': 37, 'hiringInterviewGhosting': 35, 'management': 30, 'remoteHybrid': 23, 'layoffsJobSecurity': 16, 'contractsInsurance': 15, 'scamFraud': 12, 'workLifeBalance': 8, 'environmentCulture': 7, 'warning': 6, 'toxicity': 4, 'workloadOvertime': 4}
- Dimension sub-score counts (never one blended number): posts {'growth': 128, 'compensation': 107, 'workLifeBalance': 38, 'environment': 33, 'management': 28}; comments {'growth': 73, 'compensation': 69, 'workLifeBalance': 35, 'management': 30, 'environment': 10}
- Roles in posts: {'dataAi': 79, 'junior': 66, 'backend': 57, 'senior': 48, 'frontend': 44, 'mobile': 35, 'fullstack': 29, 'devopsCloud': 19, 'qa': 18, 'productDesign': 16}
- Sentiment (keyword direction): posts {'neutral': 508, 'positive': 86, 'negative': 17, 'mixed': 10}; comments {'neutral': 1830, 'positive': 95, 'negative': 35, 'mixed': 7}
- Interview mentions in comments: {'hrStage': 26, 'offerStage': 25, 'rejection': 10, 'taskAssessment': 7, 'waitingTimeline': 4}
- Recency windows (posts): {'last6m': 214, 'older': 268, '6to12m': 139} (weights for any future score: last6m=1.0, 6to12m=0.7, older=0.4)

## Companies (suppression: slices below 5 distinct posts hidden)

Confidence badge by distinct posts: weak <10, medium 10–29, strong 30+. Direction shown only at 10+; comparison 30+; ranking 50+. Bayesian shrinkage (prior weight 10 toward group mean) applies to any future score; no score is published below threshold.

| Company | Distinct posts | Comments | Confidence | Comment sentiment | Burst weeks flagged |
|---|---:|---:|---|---|---:|
| Wuzzuf | 13 | 76 | medium | {'neutral': 68, 'positive': 5, 'negative': 2, 'mixed': 1} | 0 |
| Google | 11 | 26 | medium | {'neutral': 26} | 0 |
| VOIS | 9 | 35 | weak | {'neutral': 27, 'positive': 8} | 0 |
| Talabat | 7 | 8 | weak | {'neutral': 7, 'negative': 1} | 0 |
| Vodafone | 6 | 20 | weak | {'neutral': 18, 'positive': 1, 'negative': 1} | 0 |
| Noon | 5 | 22 | weak | {'neutral': 18, 'negative': 3, 'mixed': 1} | 0 |

- Companies below 5 distinct posts (suppressed from table): 39. Companies reaching 10+ distinct posts: ['Wuzzuf', 'Google'].
- Burst flag = 4+ distinct posts mentioning one company in a single ISO week (possible campaign); flagged bursts are excluded from any future direction/score and the flag count reported. Author-level burst checks are impossible (no author IDs).
- Correction vs the 13:16 report: distinct-post counts are now counted strictly as distinct posts mentioning the company in the post itself; the earlier table's higher counts (e.g. Wuzzuf 20, Noon 11) appear to have mixed in comment mentions, so company counts dropped on recount even as the sample grew. Companies now reaching 10+ distinct posts: ['Wuzzuf', 'Google'].
- Mention ≠ experience: distinct-post counts include questions, job ads, platform references (e.g. Wuzzuf is a job platform, not an employer experience) and possible keyword false positives. No company therefore qualifies for a score/direction on this evidence alone, including any name at 10+ distinct posts, until mentions are validated as independent first-person experiences.

## Salary

- Posts with a plausible numeric figure: 12; comments: 13. Figures (EGP/month, unattributed reliably to role/company): [2000, 3000, 5000, 5000, 6000, 6000, 6000, 7000, 10000, 11000, 12000, 13000, 20000, 25000, 28000, 35000, 37000, 40000, 50000, 50000, 60000, 60000, 61131, 70000, 100000, 100000, 100000, 120000, 130000, 200000].
- Verification tiers: {'C': 11, 'B': 11, 'A': 3, 'unverified_single': 5} (the fifth count is derived as 30 total figures minus 25 in A/B/C; A=first-person/offer, B=figure repeated across 2+ distinct posts, C=question/hearsay, unverified_single=single non-first-person mention).
- No salary range/median is publishable for any company/role slice (needs 5+ attributable figures per slice).

## Methodology disclosure (AAPOR-style, for the workspace)

- Population: posts/comments in the private Facebook group "Don't work there (Tech ONLY)" (~38,000 members, created Feb 2025). Sampling: nonprobability, self-selected; activity paging + monthly creation-time windows + weekly time-window slicing (NEW_POSTS/MOST_RECENT_ACTIVITY/MOST_REACTS, day-slicing on caps) + keyword/company searches via the authorized connector, 2025-02-08 to 2026-12-15 in series. Sample: 621 unique posts, 1967 top-level comments. Classification: Arabic-dialect + English keyword rules (directional); blind hand-classified validation subsample of 200 posts done 2026-12-15, error rates published in the Classification validation section (post-type accuracy 49.5%, sentiment accuracy 66.5%). No margin of error is reported (invalid for nonprobability samples); confidence badges by sample size instead. Bias: negative-selection group name, question-heavy traffic, short mostly-neutral comments, replies unreadable, unverified anonymous accounts, search terms shape what is found, coverage denominator unknown. Privacy: aggregated/anonymized only, no verbatim text or author identification, slices below 5 suppressed, correction/removal route required; admin permission does not substitute for each author's republication consent; admin status unverified from the connected account (member role).

## Classification validation (blind hand-classified subsample, 2026-12-15)

Design: 170 core posts stratified proportionally by quarter + 30 enrichment posts (all rare postTypes, salary-figure, econ-theme, job-seeking, negative/mixed sentiment positives) so precision on rare labels is estimable. Per-label precision/recall are reported on the full 200 with the oversampling noted; core-only figures are reported alongside for postType/sentiment. Gold labels: 8 batches of 25, blind to predicted labels, caption text only, codebook precedence negative>positive>jobAd>jobSeeking>coursePromotion>asking>other. Single labeller per post (agent), no inter-rater check: gold itself has error. Validation calls: 200 post reads (caption only; no text/authors saved). Enrichment oversamples rare positives, so full-200 per-label precision/recall for rare labels is estimable but full-200 accuracy is not a population accuracy; core-170 (quarter-stratified) accuracy is the population-facing figure.

### Post type (full 200): accuracy 49.5% (n=200)

| Label | Gold | Predicted | Precision | Recall | F1 |
|---|---:|---:|---:|---:|---:|
| askingForInfo | 114 | 86 | 0.83 | 0.62 | 0.71 |
| coursePromotion | 2 | 4 | 0.00 | 0.00 | 0.00 |
| jobAd | 3 | 16 | 0.06 | 0.33 | 0.10 |
| jobSeeking | 30 | 2 | 0.50 | 0.03 | 0.06 |
| negativeExperienceExplicit | 11 | 5 | 0.60 | 0.27 | 0.38 |
| otherUnclear | 36 | 85 | 0.26 | 0.61 | 0.36 |
| positiveMixedExplicit | 4 | 2 | 0.50 | 0.25 | 0.33 |

Top confusions (gold -> predicted): askingForInfo->otherUnclear x37, jobSeeking->otherUnclear x19, jobSeeking->jobAd x8, otherUnclear->askingForInfo x8, otherUnclear->jobAd x5, negativeExperienceExplicit->askingForInfo x4, askingForInfo->coursePromotion x3, negativeExperienceExplicit->otherUnclear x2

### Post type (core 170): accuracy 51.8% (n=170)

| Label | Gold | Predicted | Precision | Recall | F1 |
|---|---:|---:|---:|---:|---:|
| askingForInfo | 100 | 77 | 0.86 | 0.66 | 0.75 |
| coursePromotion | 2 | 0 | n/a | 0.00 | 0.00 |
| jobAd | 3 | 14 | 0.07 | 0.33 | 0.12 |
| jobSeeking | 28 | 2 | 0.50 | 0.04 | 0.07 |
| negativeExperienceExplicit | 5 | 1 | 0.00 | 0.00 | 0.00 |
| otherUnclear | 30 | 75 | 0.27 | 0.67 | 0.38 |
| positiveMixedExplicit | 2 | 1 | 0.00 | 0.00 | 0.00 |

Top confusions (gold -> predicted): askingForInfo->otherUnclear x32, jobSeeking->otherUnclear x17, jobSeeking->jobAd x8, otherUnclear->askingForInfo x6, otherUnclear->jobAd x4, jobAd->otherUnclear x2, positiveMixedExplicit->otherUnclear x2, jobSeeking->askingForInfo x2

### Sentiment (full 200): accuracy 66.5% (n=200)

| Label | Gold | Predicted | Precision | Recall | F1 |
|---|---:|---:|---:|---:|---:|
| mixed | 6 | 6 | 0.00 | 0.00 | 0.00 |
| negative | 40 | 7 | 0.86 | 0.15 | 0.26 |
| neutral | 146 | 159 | 0.79 | 0.86 | 0.82 |
| positive | 8 | 28 | 0.07 | 0.25 | 0.11 |

Top confusions (gold -> predicted): negative->neutral x26, neutral->positive x19, positive->neutral x5, negative->positive x4, negative->mixed x4, mixed->neutral x3, mixed->positive x3, neutral->mixed x2

### Sentiment (core 170): accuracy 68.8% (n=170)

| Label | Gold | Predicted | Precision | Recall | F1 |
|---|---:|---:|---:|---:|---:|
| mixed | 5 | 4 | 0.00 | 0.00 | 0.00 |
| negative | 27 | 3 | 0.67 | 0.07 | 0.13 |
| neutral | 132 | 140 | 0.81 | 0.86 | 0.83 |
| positive | 6 | 23 | 0.09 | 0.33 | 0.14 |

Top confusions (gold -> predicted): negative->neutral x21, neutral->positive x17, mixed->neutral x3, positive->neutral x3, negative->positive x2, mixed->positive x2, negative->mixed x2, neutral->mixed x2

### Themes (multi-label, full 200): micro precision 0.69, recall 0.50, F1 0.58; exact label-set match 31.5%

| Label | Gold | Predicted | Precision | Recall | F1 |
|---|---:|---:|---:|---:|---:|
| salaryCompensation | 46 | 40 | 0.85 | 0.74 | 0.79 |
| learningGrowth | 50 | 42 | 0.50 | 0.42 | 0.46 |
| internship | 18 | 21 | 0.71 | 0.83 | 0.77 |
| cvPortfolio | 16 | 23 | 0.61 | 0.88 | 0.72 |
| hiringInterviewGhosting | 22 | 20 | 0.60 | 0.55 | 0.57 |
| referral | 11 | 9 | 0.44 | 0.36 | 0.40 |
| remoteHybrid | 14 | 14 | 0.86 | 0.86 | 0.86 |
| environmentCulture | 25 | 14 | 0.86 | 0.48 | 0.61 |
| management | 9 | 9 | 0.67 | 0.67 | 0.67 |
| layoffsJobSecurity | 17 | 10 | 1.00 | 0.59 | 0.74 |
| contractsInsurance | 8 | 10 | 0.40 | 0.50 | 0.44 |
| jobSeeking | 47 | 3 | 1.00 | 0.06 | 0.12 |
| warning | 10 | 4 | 1.00 | 0.40 | 0.57 |
| workloadOvertime | 5 | 2 | 1.00 | 0.40 | 0.57 |
| scamFraud | 4 | 1 | 1.00 | 0.25 | 0.40 |
| workLifeBalance | 3 | 0 | n/a | 0.00 | 0.00 |
| toxicity | 4 | 2 | 0.00 | 0.00 | 0.00 |

### Economic themes (multi-label, full 200): micro precision 0.55, recall 0.51, F1 0.53; exact label-set match 80.5%

| Label | Gold | Predicted | Precision | Recall | F1 |
|---|---:|---:|---:|---:|---:|
| currency | 6 | 8 | 0.62 | 0.83 | 0.71 |
| layoffsJobScarcity | 27 | 18 | 0.56 | 0.37 | 0.44 |
| emigrationRemoteDollar | 8 | 12 | 0.50 | 0.75 | 0.60 |
| freelanceEscape | 4 | 6 | 0.50 | 0.75 | 0.60 |
| salaryInadequacy | 2 | 0 | n/a | 0.00 | 0.00 |

### Roles (multi-label, full 200): micro precision 0.81, recall 0.83, F1 0.82; exact label-set match 78.5%

| Label | Gold | Predicted | Precision | Recall | F1 |
|---|---:|---:|---:|---:|---:|
| backend | 21 | 23 | 0.87 | 0.95 | 0.91 |
| frontend | 18 | 15 | 0.87 | 0.72 | 0.79 |
| fullstack | 15 | 12 | 1.00 | 0.80 | 0.89 |
| mobile | 15 | 14 | 0.86 | 0.80 | 0.83 |
| dataAi | 13 | 23 | 0.52 | 0.92 | 0.67 |
| qa | 2 | 7 | 0.29 | 1.00 | 0.44 |
| devopsCloud | 9 | 6 | 0.83 | 0.56 | 0.67 |
| productDesign | 3 | 2 | 1.00 | 0.67 | 0.80 |
| junior | 20 | 19 | 0.84 | 0.80 | 0.82 |
| senior | 20 | 19 | 1.00 | 0.95 | 0.97 |

- Companies: dictionary-scope micro precision 0.67, recall 0.94 (gold mentions in scope 33, predicted 46); against all named orgs/tools/platforms recall is 0.27, i.e. most named organisations are outside the employer dictionary. Gold includes any named org/tool/platform; the keyword dictionary only covers listed employers, so all-orgs recall is a coverage measure, not pure error. Dictionary-scope restricts gold to names the dictionary could in principle emit. Predicted names canonicalised: Egypt-suffix and underscore duplicates merged (e.g. VOIS/_VOIS Egypt, Foodics/Foodics Egypt counted once).
- Salary figures: exact-value precision 0.47, recall 0.64; post-level (any figure) precision 0.50, recall 0.86. Roughly half of extracted figures are not monthly EGP salary amounts, so salary medians/tiers remain unpublished.
- Question flag accuracy 68.0% (keyword '?' vs semantic question).
- Interpretation (what changes): job-seeking is severely undercounted (recall ~0.03-0.06; most such posts land in otherUnclear/jobAd), job ads are severely overcounted (precision ~0.06), asking-for-info is undercounted, otherUnclear is a residual bucket, not a real category share. Sentiment: positive is mostly false positives (precision ~0.07; polite/generic words), negative is mostly missed (recall ~0.15); sentiment shares and any per-company sentiment direction from keywords alone are not publishable. Themes are usable only directionally for salaryCompensation, internship, cvPortfolio, remoteHybrid, layoffsJobSecurity; learningGrowth, referral, contractsInsurance, toxicity and jobSeeking theme counts are not reliable. Economic-theme counts are directional at best (micro F1 ~0.53; layoffsJobScarcity precision/recall ~0.56/0.37), so quarter shares need the thin-quarter caveat plus this classification error. Roles are the strongest layer (micro F1 ~0.82) except dataAi/qa overcounting. Company mention precision ~0.67 means roughly a third of dictionary mentions are substring/generic-word false positives, reinforcing: mention counts are not experience counts and no company direction/score is justified.

## Baseline (2026-12-15 audits, unchanged, overlap unknown)

- 364 unique posts (2025-02-08 to 2026-12-14, concentrated 2026-04 to 2026-10); 983 comments across 220 posts; post types asking 133/321, other 140, job ad 20, job seeking 17, explicit negative 5, course 4, positive/mixed 2; comment sentiment neutral 835, negative 65, positive 57, mixed 26; strongest company coverage VOIS 30 comments / 6 distinct posts; salary figures in 7 comments (3k–100k EGP). Full detail: ~/workspace/research_notes/dont-work-there-audit-20261215/report.md and ~/workspace/research_notes/dont-work-there-comments-20261215/report.md.

## Embed-ready summary (JSON)

```json
{
  "group": "Don't work there (Tech ONLY)",
  "lastUpdated": "2026-12-16",
  "harness": {
    "exhausted": true,
    "completionReady": true,
    "zeroNewPostStreak": 2,
    "pendingSlicingUnits": 0,
    "pendingSearches": 0,
    "pendingCommentPosts": 0,
    "checkedAt": "2026-12-16T01:16+02:00"
  },
  "seriesUniquePosts": 621,
  "seriesV2TaggedPosts": 621,
  "seriesCommentsRead": 1967,
  "seriesPostsCommentRead": 520,
  "seriesDateRange": [
    "2025-02-08",
    "2026-12-15"
  ],
  "baselineUniquePosts20261215Audits": 364,
  "baselineCommentsRead": 983,
  "overlapSeriesVsBaseline": "unknown (baseline IDs not retained); totals must not be added",
  "weeklySlicing": {
    "NEW_POSTS": {
      "weeksAttempted": 98,
      "weeksExhausted": 97,
      "newPosts": 204,
      "pages": 339,
      "daySlicedWeeks": 0
    },
    "MOST_RECENT_ACTIVITY": {
      "weeksAttempted": 98,
      "weeksExhausted": 97,
      "newPosts": 26,
      "pages": 354,
      "daySlicedWeeks": 0
    },
    "MOST_REACTS": {
      "weeksAttempted": 98,
      "weeksExhausted": 97,
      "newPosts": 0,
      "pages": 101,
      "daySlicedWeeks": 0
    }
  },
  "searchesExhausted": 179,
  "searchesTotal": 179,
  "postTypes": {
    "otherUnclear": 304,
    "askingForInfo": 245,
    "jobAd": 47,
    "jobSeeking": 14,
    "negativeExperienceExplicit": 5,
    "coursePromotion": 4,
    "positiveMixedExplicit": 2
  },
  "postThemes": {
    "learningGrowth": 121,
    "salaryCompensation": 107,
    "cvPortfolio": 93,
    "internship": 81,
    "hiringInterviewGhosting": 74,
    "remoteHybrid": 33,
    "environmentCulture": 29,
    "referral": 28,
    "management": 28,
    "layoffsJobSecurity": 24,
    "contractsInsurance": 17,
    "jobSeeking": 16,
    "workloadOvertime": 5,
    "toxicity": 5,
    "warning": 4,
    "scamFraud": 3,
    "workLifeBalance": 2
  },
  "commentThemes": {
    "cvPortfolio": 107,
    "learningGrowth": 70,
    "salaryCompensation": 69,
    "internship": 45,
    "referral": 37,
    "hiringInterviewGhosting": 35,
    "management": 30,
    "remoteHybrid": 23,
    "layoffsJobSecurity": 16,
    "contractsInsurance": 15,
    "scamFraud": 12,
    "workLifeBalance": 8,
    "environmentCulture": 7,
    "warning": 6,
    "toxicity": 4,
    "workloadOvertime": 4
  },
  "postDimensions": {
    "growth": 128,
    "compensation": 107,
    "workLifeBalance": 38,
    "environment": 33,
    "management": 28
  },
  "commentDimensions": {
    "growth": 73,
    "compensation": 69,
    "workLifeBalance": 35,
    "management": 30,
    "environment": 10
  },
  "rolesPosts": {
    "dataAi": 79,
    "junior": 66,
    "backend": 57,
    "senior": 48,
    "frontend": 44,
    "mobile": 35,
    "fullstack": 29,
    "devopsCloud": 19,
    "qa": 18,
    "productDesign": 16
  },
  "commentSentiment": {
    "neutral": 1830,
    "positive": 95,
    "negative": 35,
    "mixed": 7
  },
  "postSentiment": {
    "neutral": 508,
    "positive": 86,
    "negative": 17,
    "mixed": 10
  },
  "economicByQuarter": [
    {
      "quarter": "2025-Q1",
      "posts": 72,
      "comments": 378,
      "econPosts": 9,
      "econSharePct": 12.5,
      "econThemes": {
        "emigrationRemoteDollar": 3,
        "currency": 2,
        "freelanceEscape": 2,
        "layoffsJobScarcity": 2
      },
      "layoffMentions": 2,
      "emigrationRemoteDollar": 3,
      "sentiment": {
        "neutral": 58,
        "positive": 12,
        "mixed": 1,
        "negative": 1
      },
      "salaryFigures": 4,
      "salaryMedianEgp": null,
      "thin": true
    },
    {
      "quarter": "2025-Q2",
      "posts": 113,
      "comments": 502,
      "econPosts": 12,
      "econSharePct": 10.6,
      "econThemes": {
        "layoffsJobScarcity": 6,
        "emigrationRemoteDollar": 4,
        "freelanceEscape": 2,
        "currency": 1
      },
      "layoffMentions": 6,
      "emigrationRemoteDollar": 4,
      "sentiment": {
        "neutral": 94,
        "positive": 15,
        "negative": 3,
        "mixed": 1
      },
      "salaryFigures": 8,
      "salaryMedianEgp": 12500,
      "thin": false
    },
    {
      "quarter": "2025-Q3",
      "posts": 60,
      "comments": 107,
      "econPosts": 8,
      "econSharePct": 13.3,
      "econThemes": {
        "layoffsJobScarcity": 3,
        "emigrationRemoteDollar": 3,
        "freelanceEscape": 1,
        "currency": 1
      },
      "layoffMentions": 3,
      "emigrationRemoteDollar": 3,
      "sentiment": {
        "neutral": 49,
        "positive": 7,
        "negative": 3,
        "mixed": 1
      },
      "salaryFigures": 0,
      "salaryMedianEgp": null,
      "thin": true
    },
    {
      "quarter": "2025-Q4",
      "posts": 26,
      "comments": 90,
      "econPosts": 2,
      "econSharePct": 7.7,
      "econThemes": {
        "emigrationRemoteDollar": 1,
        "layoffsJobScarcity": 1
      },
      "layoffMentions": 1,
      "emigrationRemoteDollar": 1,
      "sentiment": {
        "neutral": 19,
        "positive": 5,
        "mixed": 2
      },
      "salaryFigures": 0,
      "salaryMedianEgp": null,
      "thin": true
    },
    {
      "quarter": "2026-Q1",
      "posts": 67,
      "comments": 191,
      "econPosts": 9,
      "econSharePct": 13.4,
      "econThemes": {
        "layoffsJobScarcity": 5,
        "currency": 3,
        "emigrationRemoteDollar": 2,
        "freelanceEscape": 1
      },
      "layoffMentions": 5,
      "emigrationRemoteDollar": 2,
      "sentiment": {
        "neutral": 51,
        "positive": 11,
        "negative": 3,
        "mixed": 2
      },
      "salaryFigures": 7,
      "salaryMedianEgp": 60000,
      "thin": true
    },
    {
      "quarter": "2026-Q2",
      "posts": 90,
      "comments": 219,
      "econPosts": 11,
      "econSharePct": 12.2,
      "econThemes": {
        "layoffsJobScarcity": 7,
        "emigrationRemoteDollar": 2,
        "freelanceEscape": 2,
        "costOfLivingInflation": 1
      },
      "layoffMentions": 7,
      "emigrationRemoteDollar": 2,
      "sentiment": {
        "neutral": 74,
        "positive": 12,
        "mixed": 2,
        "negative": 2
      },
      "salaryFigures": 0,
      "salaryMedianEgp": null,
      "thin": true
    },
    {
      "quarter": "2026-Q3",
      "posts": 145,
      "comments": 334,
      "econPosts": 21,
      "econSharePct": 14.5,
      "econThemes": {
        "emigrationRemoteDollar": 8,
        "layoffsJobScarcity": 7,
        "freelanceEscape": 5,
        "currency": 3
      },
      "layoffMentions": 7,
      "emigrationRemoteDollar": 8,
      "sentiment": {
        "neutral": 122,
        "positive": 20,
        "negative": 3
      },
      "salaryFigures": 6,
      "salaryMedianEgp": 30000,
      "thin": false
    },
    {
      "quarter": "2026-Q4",
      "posts": 48,
      "comments": 146,
      "econPosts": 3,
      "econSharePct": 6.2,
      "econThemes": {
        "layoffsJobScarcity": 3
      },
      "layoffMentions": 3,
      "emigrationRemoteDollar": 0,
      "sentiment": {
        "neutral": 41,
        "positive": 4,
        "negative": 2,
        "mixed": 1
      },
      "salaryFigures": 5,
      "salaryMedianEgp": 6000,
      "thin": true
    }
  ],
  "companiesAtOrAbove5DistinctPosts": [
    {
      "company": "Wuzzuf",
      "distinctPosts": 13,
      "comments": 76,
      "confidence": "medium",
      "sentimentComments": {
        "neutral": 68,
        "positive": 5,
        "negative": 2,
        "mixed": 1
      },
      "dimensionsComments": {
        "compensation": 6,
        "workLifeBalance": 4,
        "growth": 4,
        "environment": 1,
        "management": 1
      },
      "recencyDistinctPostMentions": {
        "6to12m": 6,
        "last6m": 4,
        "older": 3
      },
      "burstWeeksFlagged": 0
    },
    {
      "company": "Google",
      "distinctPosts": 11,
      "comments": 26,
      "confidence": "medium",
      "sentimentComments": {
        "neutral": 26
      },
      "dimensionsComments": {
        "management": 1,
        "growth": 1
      },
      "recencyDistinctPostMentions": {
        "6to12m": 4,
        "last6m": 6,
        "older": 1
      },
      "burstWeeksFlagged": 0
    },
    {
      "company": "VOIS",
      "distinctPosts": 9,
      "comments": 35,
      "confidence": "weak",
      "sentimentComments": {
        "neutral": 27,
        "positive": 8
      },
      "dimensionsComments": {
        "compensation": 2,
        "workLifeBalance": 1
      },
      "recencyDistinctPostMentions": {
        "6to12m": 5,
        "older": 2,
        "last6m": 2
      },
      "burstWeeksFlagged": 0
    },
    {
      "company": "Talabat",
      "distinctPosts": 7,
      "comments": 8,
      "confidence": "weak",
      "sentimentComments": {
        "neutral": 7,
        "negative": 1
      },
      "dimensionsComments": {
        "growth": 1
      },
      "recencyDistinctPostMentions": {
        "6to12m": 3,
        "last6m": 3,
        "older": 1
      },
      "burstWeeksFlagged": 0
    },
    {
      "company": "Vodafone",
      "distinctPosts": 6,
      "comments": 20,
      "confidence": "weak",
      "sentimentComments": {
        "neutral": 18,
        "positive": 1,
        "negative": 1
      },
      "dimensionsComments": {},
      "recencyDistinctPostMentions": {
        "older": 3,
        "6to12m": 2,
        "last6m": 1
      },
      "burstWeeksFlagged": 0
    },
    {
      "company": "Noon",
      "distinctPosts": 5,
      "comments": 22,
      "confidence": "weak",
      "sentimentComments": {
        "neutral": 18,
        "negative": 3,
        "mixed": 1
      },
      "dimensionsComments": {
        "compensation": 2,
        "workLifeBalance": 1
      },
      "recencyDistinctPostMentions": {
        "last6m": 2,
        "older": 1,
        "6to12m": 2
      },
      "burstWeeksFlagged": 0
    }
  ],
  "companiesBelow5DistinctPostsSuppressed": 39,
  "companiesReaching10DistinctPosts": [
    "Wuzzuf",
    "Google"
  ],
  "salary": {
    "figurePosts": 12,
    "figureComments": 13,
    "figuresEgpPerMonth": [
      2000,
      3000,
      5000,
      5000,
      6000,
      6000,
      6000,
      7000,
      10000,
      11000,
      12000,
      13000,
      20000,
      25000,
      28000,
      35000,
      37000,
      40000,
      50000,
      50000,
      60000,
      60000,
      61131,
      70000,
      100000,
      100000,
      100000,
      120000,
      130000,
      200000
    ],
    "tiers": {
      "C": 11,
      "B": 11,
      "A": 3,
      "unverified_single": 5
    },
    "publishableRanges": 0
  },
  "interviewCommentMentions": {
    "hrStage": 26,
    "offerStage": 25,
    "rejection": 10,
    "taskAssessment": 7,
    "waitingTimeline": 4
  },
  "coverageDenominator": "cannot be estimated from connector (no total post count; paging returns capped subsets)",
  "independence": "author IDs not returned by connector for group posts/comments; distinct posts used as proxy",
  "classificationValidation": {
    "sampleSize": 200,
    "coreSize": 170,
    "postTypeAccuracyFull200": 0.495,
    "postTypeAccuracyCore170": 0.518,
    "sentimentAccuracyFull200": 0.665,
    "themesMicro": {
      "tp": 154,
      "fp": 70,
      "fn": 155,
      "precision": 0.688,
      "recall": 0.498,
      "f1": 0.578
    },
    "econThemesMicro": {
      "tp": 24,
      "fp": 20,
      "fn": 23,
      "precision": 0.545,
      "recall": 0.511,
      "f1": 0.527
    },
    "rolesMicro": {
      "tp": 113,
      "fp": 27,
      "fn": 23,
      "precision": 0.807,
      "recall": 0.831,
      "f1": 0.819
    },
    "companiesDictionaryScope": {
      "tp": 31,
      "fp": 15,
      "fn": 2,
      "precision": 0.674,
      "recall": 0.939,
      "f1": 0.785
    },
    "companiesAllNamedOrgs": {
      "tp": 31,
      "fp": 15,
      "fn": 86,
      "precision": 0.674,
      "recall": 0.265,
      "f1": 0.38
    },
    "salaryFiguresExactValues": {
      "tp": 7,
      "fp": 8,
      "fn": 4,
      "precision": 0.467,
      "recall": 0.636,
      "f1": 0.538
    },
    "questionAccuracy": 0.68,
    "detail": "hidden_files/validation_results.json"
  },
  "biasWarning": "Negative-selection, self-selected, activity/search-weighted sample; keyword classification directional; replies unreadable; no company score below 10 independent experiences; no salary range below 5 attributable figures."
}
```
