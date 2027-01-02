# Backlog

Prioritized queue for the daily agent. One primary item per run. Check items off
with the date; add discoveries at the appropriate tier.

## P0 — unblockers

- [x] **Jan 1 — Cabrillo daily closing time at point of use.** Source
      `d81d9c8`, Production `9009863887`: shared notice now shows NPS's
      4:30 PM tidepool/coastal closure separately from modeled intervals
      and holiday exclusions. NPS source checked Jan 1. Fresh/committed
      builds, 132 tests and 16 preview/live desktop/mobile route checks
      pass; all other stations excluded. No prediction, recipient or
      newsletter activation change. The Cabrillo article brief stays open.

- [x] **Dec 31 — La Jolla sunset and planning labels corrected.** Source
      `4d9ff41`, Production `8990820634`: Jan 11/25 after-sunset lows are
      explicit in the lead/FAQ/narrative; old Finder arrival-offset copy
      removed, Dec 31 chart caption date-neutral. All 112 table lines and
      morning January coverage preserved. Build/131 tests, full-chart and
      sunset recompute, nine links, preview/live desktop/mobile and exact
      live HTML match pass. Newsletter hold unchanged; no email.

- [x] **Dec 30 — Seattle daylight and chart labels corrected.** Source
      `74bc08f`, Production `8966232046`: Feb 15 is explicitly the first
      minus interval with at least 30 minutes of daylight overlap; Jan 3
      already has a nighttime minus interval. December caption no longer
      calls the month passed on Dec 30. Scores are separated from access.
      Morning rollover, all 47 table lines, anchors and source/access text
      preserved. Build/131 tests, full-range recompute, 15 links and live
      desktop/mobile pass. No newsletter activation or email.

- [x] **Dec 28 — held newsletter year-boundary labels corrected.**
      Source `cc029c6`, Production deployment `8910740190`: Dec 31–Jan 6
      HTML/plain headings and subject now distinguish 2026 from 2027.
      Same-year output unchanged. Red/green regression, fresh and committed
      builds, 131 tests, six-interval recompute, eight links and desktop/mobile
      preview pass. All 132 held files preserved. Delivery remains held;
      this correction does not authorize the Dec 31 issue or a test email.

- [x] **Dec 27 — Acadia full-range and ranking accuracy.** `6c3cf32`,
      Production deployment `8886027694`: afternoon low dates corrected
      to Jan 2 (qualifying), Jan 19 (minus) and Jan 21 (Good); January
      ranking and February daylight trend corrected. Dec 27 morning low
      labeled passed; fixed Dec 28–31 count is four Skip-band intervals.
      All 106 table lines and official access section preserved. Build,
      130 tests, complete-range recompute and live desktop/mobile pass.

- [x] **Jan 1 — Acadia year-boundary framing, done 2027-01-01.** Commit
      `9871a93`: lead now opens with the verified January distinctions
      (first qualifying afternoon low Jan 2, +0.60 ft 12:50 PM score 26;
      first afternoon minus low Jan 19, −0.19 ft 1:38 PM score 41; Good
      run Jan 21–23 with its deepest −1.89 ft low after sunset), all
      verified against the 2027-01-01 fact sheet and station data. The
      Nov 23–Dec 31 chart, its FAQ and the 2026 windows FAQ labeled
      passed; top-eight rows kept as a ranked selection, re-verified
      unchanged in today's next-60-day facts; all table values,
      computation stamps and NPS guidance preserved. February calendar
      linked (published same commit). Same-commit national-guide fix and
      §2c rollover below.

- [x] **Jan 1 — February 2027 month rollover (§2c), done 2027-01-01.**
      Commit `9871a93` adds 2027-02 to published-months.json (eighth
      month, 12 stations, sitemap 165 → 177). Gate evidence: targeted
      URL Inspection of all 12 2027-01 pages — 7 Submitted and indexed
      (first crawls Dec 3–31), 5 Discovered–not indexed/never crawled
      (charleston, port-orford, monterey, pillar-point, san-diego) —
      plus GSC Dec 3–30 clicks on six January pages (seattle 2027-01:
      15 clicks / 291 impressions / position 5.4). Committed data
      coverage runs through 2028-02-05, so a plain build generated the
      pages; verify-output 12 × 8 months, 177 URLs.

- [ ] **Weekly indexing review (§2a′) — include the five uncrawled
      2027-01 month pages.** Jan 1 targeted inspection found
      charleston-or, port-orford-or, monterey-ca, pillar-point-ca and
      san-diego-ca 2027-01 pages "Discovered – currently not indexed",
      never crawled, a month after publication (Dec 1 batch: 11/12
      indexed). At the next first-run-of-week inspection, sample these
      five explicitly; if still unfetched, add contextual links from
      top-click guides to the affected month pages per §2a′ before any
      conversion work on them. The new 2027-02 pages should also appear
      in that sample.

- [x] **Dec 26 — release the held public-copy correction.** `8322fd8` is
      live on Production deployment `8866886860`. Shared guide calendar
      prompts and Tools copy separate modeled intervals/daylight from access;
      article-specific signup forms disclose the hold. National Dec 24–25
      minima are labeled past, preserving all 77 data rows and the anchor.
      Fresh/committed-data builds, 130 tests, output gate, desktop/mobile and
      live data/feed checks pass. Sender hold remains intact; no email.
      This supersedes the Dec 25 local-only authentication blocker.

- [x] **Dependency audit follow-up after Dec 22 Next patch — done 2026-12-23.**
      Lockfile-only commit `a7d934b`: dompurify 3.4.17 → 3.5.2 (via posthog-js)
      and semver 7.8.5 → 7.8.6 / 6.3.1 → 6.3.2 (via sharp and dev chains),
      both in-range transitive bumps; `npm audit fix`'s broader dev-chain churn
      was rejected in favor of `npm update dompurify semver`. Clean locked
      install, build + verify-output and 132 tests pass; `npm audit --omit=dev`
      now reports zero findings. No direct dependency, config or source change;
      newsletter hold untouched.

- [ ] **Dec 24 newsletter — enforced delivery hold remains.** Dec 22
      follow-up corrects the HTML/plain interval/daylight/sunset/access copy,
      quiet-week fallback and missing species label. The Dec 24–30 local
      preview retains 12 intervals/five stations; recompute, complete visual
      review and 11 live links pass. `send-weekly.mjs` now rejects all sends
      before data, credentials or network, including `--owner-reviewed`.
      No queued Resend issue observed; newest of 19 broadcasts remains Dec 10.
      Scheduled-operator UI was unavailable; the current-source guard is
      tested independently of the scheduler. Do not activate, send, backfill,
      send test mail or change recipients. Clearing the hold needs a separate
      authorized source change after template/actual-issue and all existing
      live/consent/suppression/adverse-event gates pass. See the runbook.

- [x] **First full scheduled refresh after Dec 22 recovery — verified
      2026-12-23.** The 06:08 UTC run (`51262766114`, 3m56s) was a full
      refresh: pipeline + tests green, commit `074e506` landed on main,
      and the run log shows `IndexNow: submitted 165 URLs — HTTP 200`.
      Production serves the new data (station JSON `generatedAt`
      1798006170891 identical committed vs live) and the live ICS retains
      the corrected interval/daylight/access wording. PostHog production
      event receipt also confirmed post-restoration (35 pageviews Dec 22,
      16 by 13Z Dec 23, host-filtered). Later slots skipped correctly.

- [x] **Dec 10 hosting incident — production restored Dec 22.**
      **Dec 22 recovery verified, 22:44Z:** source `c05545a`, Production
      deployment **8774160436**; 36 GETs return 200 with expected bodies.
      All 12 datasets match Dec 22 committed data and all 12 feeds match
      the corrected exporter. Desktop/mobile Finder, ZIP, date guards,
      Christmas exclusion and form-opening checks passed. Visible Chrome's
      direct Cloud capture and QA-marked PostHog receipt are confirmed.
      Public restoration gate is resolved; newsletter's independent gate
      above remains blocking. No hosting/spend/DNS change made here.
      Historical incident record follows.

      First independently observed at 18:16Z: homepage, guide, Finder,
      station JSON, ICS, sitemap and the exact deployment URL all return
      **HTTP 402 / `DEPLOYMENT_DISABLED`**. Vercel's 11:08Z notification
      confirms the free `vessareys-projects` team used **103% of the
      1,000,000 CDN-request allowance** and is paused. Its stated remedies
      are a Pro upgrade or waiting until **Jan 9, 2027**. This is a team
      request quota, not a Tidewindow visitor count; contributing projects
      and request types have not been established. Today's NOAA data landed
      and deployment 8427716592 previously succeeded, so rebuilding NOAA
      or another content push is not the remedy. Owner hosting/spend
      decision required; no plan, payment, DNS or hosting change authorized
      by this incident. Keep public content releases and newsletter sends
      on hold until live availability is restored. Operating documentation
      may still be recorded. After restoration, check HTTP 200 + expected
      bodies on the homepage, sitemap, all 12 datasets and ICS feeds, then
      browser-test Finder and newsletter links. Investigate team usage by
      project/request type before attributing the quota to this site.
      AGENT_PLAYBOOK now requires live availability before sends/releases.
      Newport remains first editorial task after this P0 is resolved.
      Evidence: heartbeat workspace `artifacts/tidewindow-health-2026-12-10/`.
      **Dec 11 status:** still 402 on homepage/sitemap/dataset/ICS at
      13:04Z; no new Vercel notice in Gmail since the 11:08Z Dec 10 email
      (still unread); usage attribution still unavailable (no API
      credential, dashboard needs login). IndexNow submissions now gated
      on the live key file serving 200 (scripts/indexnow.mjs), so the cron
      no longer invites crawls of 402 pages; gate self-heals on
      restoration. PostHog shows the impact: 118–214 pageviews/day Dec
      6–9 → 46 on Dec 10, 8 by 13Z Dec 11. Dec 17 send is blocked by the
      live gate unless restored.
      **Dec 11 heartbeat, 18:15–18:16Z:** outage unchanged across six
      HTTP probes and browser view; no newer Vercel notice. Morning
      IndexNow gate verified against the live 402 key response with all
      external writes blocked: one GET, zero POSTs, 165 submissions skipped.
      The 15:15Z cron skipped because today's refresh had already landed;
      the next full refresh must confirm the new gate in CI. Captured
      PostHog events are not a count of failed requests or all visitors
      during the outage, since the error response cannot load normal
      analytics. No new owner action beyond the existing hosting decision.
      **Dec 12 heartbeat:** first full scheduled refresh after the gate
      (`48906645132`, `a1235b1`) confirmed the key-file HTTP 402 and skipped
      all 165 IndexNow submissions in CI; this follow-up is complete.
      Six HTTP probes and the browser still show the hosting pause at
      18:15Z, with no newer provider notice. Continue the existing release
      and send holds; no additional owner decision or mitigation needed.
      **Dec 17 Thursday outcome:** this week's send was skipped under
      the live-availability gate. Six production probes and the browser
      still returned 402 at 18:17Z. Connected Resend returned 19 broadcast
      records, newest Dec 10; no Dec 17 record observed. No broadcast or
      audience mutation. The next regular Thursday slot is Dec 24 and
      remains subject to restoration and a fresh live check.
      **Dec 22 status:** six production probes still 402 at 15:38Z; no
      new Vercel operational notice (only a Dec 19 product promotion).
      **Dec 22 follow-up correction:** PostHog returns zero events with
      the exact production host since Dec 15, but current source sends
      directly to `https://us.i.posthog.com` (`site-config.ts:27`,
      `analytics.tsx:14`), not the retained `/ingest` rewrite. The zero
      count does not establish a proxy failure or zero visitors. After
      restoration, verify the loaded SDK's configured destination and
      production event receipt alongside HTTP/body/browser checks.

- [x] **Dec 10 — Thursday newsletter sent.** Broadcast
      `02c8fa82-7b5d-4d40-a522-6de6b5310ec7` to 39 subscribers (42
      contacts, 3 unsubscribed). Quiet week: 0 Good-or-better daylight
      windows Dec 10–16; established fallback named La Jolla −0.56 ft
      Thu Dec 10, score 56 (Fair), recompute-verified against committed
      data. Dec 10 18:17Z readback: status sent at 13:06:13Z;
      **38 sent / 38 delivered / 1 suppressed / 0 recorded bounces or
      complaints**, all recipient-event lists complete. The 39 subscribed
      contacts were the intended segment, not 39 confirmed deliveries.
      Site links are currently blocked by the hosting incident above.
      **Dec 11 late-event check DONE, 18:15Z:** connected recipient tools
      returned complete lists again: 38 sent / 38 delivered / 1 suppressed /
      zero recorded bounces or complaints. This supersedes the morning's
      unavailable read, without a resend, audience sync or suppression change.

- [x] **Dec 7 heartbeat — San Diego daylight and access accuracy.**
      Source `ca47bb5` separates daylight overlap from daylight at the low,
      corrects December's qualifying minus-window count to 16 and the season's
      qualifying daylight-window count to 126 (175 windows before filtering),
      and compares Cabrillo opening/closing hours without promising visit
      time. All 20 table rows preserved and independently matched. Isolated
      build: 123 tests / 165 URLs; see journal for release/browser evidence.

- [ ] **Crawl recovery follow-up — Dec 23 reinspections complete; gaps remain.**
      Fresh sample: 31/40 indexed, seven other-4xx, two discovered-not-indexed.
      All seven 4xx-status URLs now serve 200/self-canonical HTML without
      noindex. Targeted checks: Seattle/San Diego city guides and La Push
      December indexed; January 6/12 indexed, Charleston/Monterey/Pillar
      Point/Port Orford/San Diego discovered-not-indexed, Seattle old 4xx
      (also live 200). Trip Picker still unknown/never crawled. The read is
      complete, recovery is not. Examine current incoming links before new
      crawl-path work; no conversion experiment on an uncrawled target.
      Existing 32-entry Google validation request not duplicated. Recheck
      crawl outcomes in the next weekly sample; active HTTP failures outrank
      this wait. See Dec 23 heartbeat journal and evidence.

      **Dec 22 recovery:** HTTP/body and browser prerequisites now pass.
      The fresh weekly sample and targeted reinspections remain undone;
      take them next before choosing a crawl-path or conversion change.
      **Dec 13 readiness check:** keep crawl-path changes deferred while
      production serves 402. After the live HTTP/body and browser recovery
      gates pass, take a fresh weekly sample and reinspect the targets below
      before choosing a crawl-path or conversion change. The date alone
      does not override the hosting incident hold.
      **Dec 14 outcome:** deferred under the existing restoration gate;
      six production probes and browser still returned the hosting pause
      at 18:14Z. No fresh indexing sample or crawl-path change performed.
      Resume this open task after recovery; do not mark it complete.
      **Dec 21 weekly outcome:** still deferred; six production probes
      and Chrome returned 402 at 18:18Z. No fresh indexing sample or
      crawl-path change; retain the same recovery prerequisite.
      Dec 7 morning sample: 36/40 indexed. Targeted heartbeat inspection:
      Seattle and San Diego city guides indexed; January month pages 7/12
      indexed, Charleston/Monterey/Pillar Point/Port Orford discovered-not-
      indexed, San Diego unknown. La Push December remains discovered-not-
      indexed; Trip Picker remains unknown/never crawled. Reinspect these
      with the weekly sample and review existing incoming links before any
      additional crawl-path change. Do not run conversion work on an
      uncrawled target. Dec 8 IndexNow follow-up DONE: actual refresh
      47976669101 built the San Diego city-guide route and submitted the
      full 165-URL sitemap (HTTP 200); independently verified in heartbeat.

- [x] **La Push guide date maintenance — done 2026-12-24 (`c27c451`); checkbox
      reconciled 2026-12-26.** The Dec 24 heartbeat entry below records the
      completed rollover (passed Dec 23 framing retired, Dec 24–31 recomputed,
      NPS notices re-fetched); this item was left unticked. Original item: The
      article's FAQ and selected-table prose still present December 23
      (−1.97 ft, score 59) as the highest-scoring *remaining* 2026 window;
      it has passed, and (as at Newport) the remaining late-December lows
      are after dark. Recompute what "remaining" means from la-push-wa
      facts, move the passed calls to past tense, keep tables as history,
      and re-check the Mora/Rialto closure notices at write time (the
      Dec 23 fix is current but undated notices can change). One article,
      one run.

- [x] **Acadia guide date maintenance — done 2026-12-25 (`83ff323`).**
      Passed Dec 23/24 framing retired, remaining-2026 set recomputed (five
      Skip-band mornings), Jan 20–23 / Feb 18–21, 2027 top-8 section added,
      NPS sources re-verified, tables byte-identical. Original item:
      Lead and two FAQs still call December 23 (−1.38 ft at 3:48 PM,
      score 58) the best-scoring remaining 2026 window "as of November 23";
      that date and the whole November run have passed. Recompute the
      remaining-period framing from bar-harbor-me facts (December 24's
      −1.65 ft low is today — decide current-vs-past at write time),
      keep the November 23–December 31 chart as history, and refresh the
      Bar Island crossing caveats from the existing NPS sources. One
      article, one run.

- [x] **San Diego city-guide date maintenance — done 2026-12-27.** Lead,
      first FAQ and December sections labeled as history; the guide now
      leads with the January 20-24 run (7.41 ft Jan 22 at 8:25 AM, -1.96 ft
      low at 3:30 PM, recompute-checked against the Dec 27 fact sheets).
      All historic table rows and daylight/park-hour limits preserved;
      Cabrillo hours and California King Tides Project dates re-verified at
      write time. Recheck again after January 24. Original item: After December
      26, label December's lead and first FAQ as history and lead with the
      January run using current complete-range facts. Preserve all historic
      table rows and explicit daylight/park-hour limits; recheck again after
      January 24. Coordinate with the existing Dec 27 national/OR/WA task.

- [x] **Dec 6 heartbeat — Seattle prediction and signup accuracy.**
      Source `9445099` corrects the prediction-as-minimum claim with NOAA
      support, removes unsupported photo timing, and describes the actual
      weekly digest. Fifteen numeric rows unchanged; isolated build passes
      123 tests / 164 URLs. See journal for release and browser evidence.
      Dec 7 follow-up complete: Seattle is Submitted and indexed (Dec 6
      crawl); the actual Dec 7 refresh built its route and submitted the
      full 164-URL sitemap to IndexNow, HTTP 200.

- [x] **Seattle guide date maintenance — DONE 2026-12-30** (`aa72f8f`):
      December lead/chart framing labeled history, lead rolled to January
      2027 from same-day facts (16 after-dark minus lows, deepest −3.25 ft
      Jan 21; Jan 25 king peak 13.09 ft), 2027 return-schedule claims
      re-verified over the complete committed range, Feb 13–14 non-minus
      first-daylight-windows bullet added, FAQ reordered, December chart
      preserved and labeled archived. Title not rolled (out of brief
      scope). Inspect again after January 27. Original brief follows.

      After the Dec 25–29 sequence, label December's lead and first FAQ as
      history and lead with January/February from current complete-range
      facts. Preserve tables; inspect again after January 27. This
      supplements the existing Dec 27 national/OR/WA and Jan 1
      historical-label gates.

- [x] **Regional king-tide signup accuracy follow-up.** DONE 2026-12-08
      (`c2b9260`): verified delivered scope against send-weekly.mjs —
      the digest lists Good-or-better daylight windows for the 7 days
      ahead by region, quiet-week fallback, species near the week's best
      station; it has no king-tide flagging and no rare alert has ever
      been sent (JOURNAL has no such send). Replaced the WA/OR/national
      endSignup promises with the sanctioned Seattle/San Diego wording,
      fixed the national guide's "follows windows as they come into
      range" line, and corrected /newsletter/ (king-tide heads-up, "in
      the pools", "Oregon coast edition", coast-picker description,
      "next 30 days" issue framing). Email template, send path and the
      widespread "your coast's ranked windows" CTA untouched; factual
      correction, not an experiment. See the 2026-12-08 journal entry.

- [x] **Dec 4 heartbeat — Mora Road vehicle closure corrected.**
      `310005c` aligns five guide notices, three FAQs and the La Push lead
      with both Dec 4 NPS road reports. Old construction history retained;
      no route-clearance inference. Isolated build: 123 tests / 163 URLs;
      all 163 Markdown table lines retained, 23 FAQs and 55 article links
      verified. Production deployment 8293936870 succeeded 18:25:00Z.
      See today's journal for live checks and the completed delivery check.

- [x] **Next operator: refill the ready content queue.** DONE 2026-12-05:
      ran fresh `flywheel 28` and `queries 28` (Nov 6–Dec 3 window) and added
      three bounded P1 briefs — Seattle king-tides guide (733-impression
      cluster, place mismatch on ranking page), San Diego king-tides guide
      (115-impression cluster, no page of its own, both SD stations covered),
      and sneaker-wave guide strengthening (981 impressions / 0 clicks /
      position ~11). Five unheld ready briefs now open (incl. sea-glass and
      Sunset Bay). Owner-held files untouched; Dec 7 indexing priority kept.
      See the 2026-12-05 journal entry.

- [x] **Dec 3 heartbeat — national guide's passed November framing corrected.**
      Source `0f699e3` leads with December's verified monthly highs, labels
      November as history, and rechecks the remaining-year low comparison
      over Dec 3–31. All 77 numeric rows retained; 673 raw lows across
      12 stations reconciled with same-day facts. Isolated content build
      passed 123 tests, rendered FAQs/links and desktop/mobile checks.
      Production deployment 8264992739 succeeded 18:19:27Z; live guide
      verified. See journal for both due search reviews.

- [x] **Dec 3 — Thursday newsletter sent.** Broadcast
      `cd4be040-99c9-4676-88c4-6b4b4da48fe0` to 41 subscribed contacts
      (~13:05Z, read back `queued`). All seven gates passed: template
      unchanged (`da93421`), audience sync +2 → 42 total (1 unsubscribed
      untouched), dry-run from Dec 3 facts, independent recompute of all
      9 Good windows (4 stations, 0 Exceptional / 0 Great), browser
      visual review, 7/7 links 200, prior broadcast `27d16dc7` at
      38/38/0/0 with 1 suppressed. Dec 3 heartbeat readback: sent at
      13:07:08Z; 40 sent / 40 delivered / 1 suppressed, no recorded bounced
      or complained recipients. The 41-contact pre-send count was not a
      delivery count. Dec 4 late-event check completed: unchanged 40 delivered /
      1 suppressed / 0 bounced / 0 complained. See journal.

- [x] **Dec 1 heartbeat — January release verified across all 12 stations.**
      All 12 new pages return 200, appear in the 163-URL sitemap, and match
      current qualifying-low and H/L-event counts; each station has all
      31 January dates. Seattle chart expansion and calendar-form opening
      work in Chrome. Both morning deployments verified; all five Mora
      notices match the continuing source disagreement. All 132 held files
      preserved. Clarified the existing exit-prompt owner-decision hold;
      no additional public content or application change. Dec 7 inspection
      retains January, La Push December and Trip Picker. See journal.

- [x] **Nov 30 heartbeat — correct renewed Mora Road closure.**
      Source `880d486` updates five notices, three FAQs and the La Push
      lead to NPS's Closed row dated Nov 24. Direct Nov 30 conditions
      fetch also reports the road closed, citing an incoming storm;
      neither road notice gives a reopening date. The old Rialto
      construction notice and August history remain separate. Final
      isolated build passes 123 tests; 163 unchanged table rows,
      23 rendered FAQ answers and 73 internal links verified. Production
      deployment 8174561201 succeeded and all five pages verified live.
      All 132 held files preserved. Read-only follow-up confirms Year
      Heatmap and Golden Hour indexed; Trip Picker alone awaits crawling
      and retains the Dec 7 review. See today's heartbeat journal.

- [x] **Nov 29 heartbeat — ready queue replenished after Glass Beach.**
      The morning release left only sea-glass and Sunset Bay ready, below
      the three-item floor. Added three bounded, evidence-backed briefs
      in P1: Fitzgerald's passed November framing, Seattle/Alki's missing
      current high/low chart, and Fort Worden's chart ending October 31.
      Five ready assignments; no second editorial publication. Verified
      the morning deployment and all 12 live station datasets/feeds.
      Nov 30 weekly indexing review still precedes routine editorial work;
      January month pages retain the Dec 1 staged indexing gate.

- [x] **Nov 28 heartbeat — align guide bodies with the December hub features.**
      Oregon still called the passed November series "days away" and
      Washington called November's peaks "next". Source `8839ef6` refreshes
      leads and first FAQs, labels November as past, and adds the complete
      December monthly-high comparison for Washington (178 highs over
      31 days per station). Oregon project dates rechecked live; same-day
      facts, all retained tables, 48 internal links, rendered FAQs and
      isolated build with 123 tests verified. Production deployment
      8133686678 succeeded; both guides verified live. All 132 held files
      preserved. Today's unaided NOAA refresh is independently confirmed;
      Nov 30 indexing and Dec 1 staged-rollout gates remain next.

- [x] **Dec 24 — La Push dated-lead maintenance complete.** `c27c451`
      labels the September–December selection as history and removes the
      passed Dec 23 remaining-window claim. Complete Dec 24–31 data show
      five modeled intervals, all with zero daylight overlap; Dec 24's
      4:35 PM interval start is after modeled 4:29 PM sunset. All 33
      Markdown table lines and their computation dates are unchanged.
      NPS closure pages rechecked Dec 24; no reopening or route-clearance
      claim. December/January full-chart links resolve. Isolated build:
      130 tests, 165 URLs. Production deployment 8827318505 and mobile
      article verified; all 132 held files preserved. See heartbeat journal.

- [x] **Acadia dated-lead maintenance — done 2026-12-25 (`83ff323`), see P0 entry.** The guide
      still names Dec 23 as the best remaining 2026 daylight-overlap window.
      Label the passed comparison as historical and recompute any
      remaining/next-window claim over the complete current range. Preserve
      tables, computation dates and daylight/access distinctions; verify
      current official access sources at write time. Check other passed
      November/December examples without changing the historical data.

- [x] **Dec 27 — roll national and OR/WA king-tide leads to January —
      done 2026-12-27.** Leads and first FAQs lead with January 2027;
      December sections carry "(passed)" headings; OR hub feature rolled to
      "January 20-24, 2027" (until 2027-01-24) and WA to "January 22-25,
      2027" (until 2027-01-25) with teasers recomputed from the Dec 27 fact
      sheets; Oregon King Tides Project January dates re-verified at write
      time. Historical comparisons and table rows preserved. Original item:
      Dec 26 `8322fd8` already labels the national Dec 24–25 low minima
      as past and keeps their fixed comparison historical. Preserve that
      correction; the lead/first FAQ and hub feature work below is still due.
      Both hub features expire `2026-12-26`; both guides now lead with
      December. On the first run after Dec 26, refresh those leads/first
      FAQs and features together from current facts and official project
      calendars. Preserve historical comparisons and separate program
      dates, station predictions, low-water windows and access. Avoid
      publishing a January date/time from an incomplete seasonal top-five
      list. This is factual maintenance, not a conversion experiment.
      Include the national guide's December lead and first FAQ, updated
      Dec 3. Recompute its remaining-2026 low comparison from the full
      then-current range; the Dec 24–25 minima will have passed. Preserve
      historical table rows and the separate daylight comparison.

- [x] **Jan 1 — national guide's remaining-2026 section labeled history,
      done 2027-01-01.** Commit `9871a93`: the "rest of 2026" FAQ,
      heading and lead-in now read "When were the lowest tides of late
      2026?" with past-tense narration; the Dec 3–31 table, its values
      and anchors preserved; no numbers changed and no 2027 replacement
      ranking added (complete-range facts rule respected). Puget Sound
      November–December zero-window sentence also moved to past tense.

- [x] **Nov 27 heartbeat — prevent heatmap test failure at month rollover.**
      A Dec 2 data-clock simulation reproduced another access assertion
      failure (16 pass / 1 fail): November leaves the live heatmap, but the
      test still expects Thanksgiving's `26 ×`. Fix `2148c79` pins only
      that test fixture's clock. Nov 28, Dec 2, Dec 26 and Jan 2 simulations
      pass 17/17 each; isolated full fresh-data build passes 123 tests,
      output verification and lint. Application code and pipeline outputs
      unchanged by the commit. See today's heartbeat journal for release
      verification. Newsletter late-event read now completed through the
      connector: 38 sent/delivered, 1 suppressed, no recorded bounce or
      complaint at 18:18Z. No resend or audience change. The Nov 28 unaided
      refresh check and Oregon feature rollover remain next.

- [x] **Nov 27 — Red refresh cron fixed again (station-page render test)
      and recovered.** Both Nov 27 scheduled runs failed on the
      access-render station-page test asserting the Thanksgiving closure
      row still renders; the page's 30-day chart drops windows with
      `lowTime <= generatedAt`, and the Nov 26 low (epoch Nov 27 00:49Z)
      passed. Same time-bomb class as `718556f`, one file over. Fix
      `bf50472` pins that render's data stamp to the holiday's eve;
      full fresh-data build green (CI condition reproduced); remaining
      access assertions swept, Dec 25 analog covered. Recovery dispatch
      landed `bcacbb5` ("data: daily NOAA refresh 2026-11-27"); live data
      verified at 13:09:48Z stamp. Unaided-refresh confirmation rolls to
      Nov 28 (both fired slots failed on the test, so the schedule itself
      is still unproven). Resend late-event re-check: broadcast status
      unchanged (`sent`, 13:13:37Z); recipient-event lists unavailable
      without the Resend connector — Nov 26 18:12Z counts remain the last
      dated result. See the Nov 27 journal.

- [x] **Nov 26 — Red refresh cron fixed and recovered; Thursday newsletter
      sent.** Both scheduled Nov 26 runs failed on the time-dependent Trip
      Picker holiday access test (it asserted Nov 25 stays selectable after
      Nov 25 had passed); fix `718556f` pins the test's data stamp to the
      trip's eve. Recovery dispatch landed `af40a55` ("data: daily NOAA
      refresh 2026-11-26"); live data verified. Weekly issue Nov 26–Dec 2
      sent after the full gate record: Broadcast `27d16dc7` to 39 contacts.
      Heartbeat readback at 18:12Z: 38 sent/delivered, 1 suppressed,
      no recorded bounce/complaint; all event lists complete. Server send
      time 13:13:37Z corrects the morning approximation. Repeat late-event
      check Nov 27 and confirm that day's refresh lands unaided. See the
      Nov 26 heartbeat journal; no resend or audience change.

- [x] **Nov 25 — Cabrillo holiday-access release completed, one day before
      the deadline.** `d978c64` rebased onto current main as `da93421`
      (conflicts: JOURNAL merged keeping both histories; Action-owned
      san-diego ICS/badge taken from main — the deploy pipeline regenerates
      them). NPS hours page re-fetched at release time: Thanksgiving and
      Christmas closures still stated. Full `PIPELINE_REFRESH=1 npm run build`
      green (verify-output OK, 123 tests incl. 17 access tests), lint clean,
      pushed to main; Production deployment 8058403813 succeeded. Live checks:
      station + 2026-11 month pages label Nov 26 closed with × marker, Nov 27
      remains the normal pick, live ICS has zero holiday DTSTARTs (committed
      old-code feed had two), disclosures intact. All held files preserved.
      See the Nov 25 journal.

- [x] **Nov 22 heartbeat — ready queue refilled after Pacific Grove.**
      Three bounded P1 refresh briefs added from current GSC and source
      evidence: Washington January monthly peaks, Acadia's passed October
      lead/current chart, and Glass Beach's November–December chart.
      Five ready assignments including sea-glass and Sunset Bay. Morning
      Pacific Grove release and all 12 live station files verified; no
      second editorial publication. See today's heartbeat journal.

- [x] **Nov 21 heartbeat — pending Cabrillo release completed.**
      Configured GitHub authentication was already working at check-in;
      independent build/raw-data/render checks passed and normal push
      succeeded. Exact-commit Production deployment and live chart verified.
      Earlier owner-login request is resolved. No second editorial change;
      all 132 held files preserved. See the heartbeat journal for current
      production health, search/product metrics and remaining Nov deadlines.

- [x] **Nov 20 heartbeat — refresh Mora Road notices after NPS reports converge.**
      Five guide notices and three FAQs now reflect the general conditions
      page's Nov 20 update to Open, agreeing with the road table's Nov 16
      row. Retained the expired Rialto destination notice and separate
      shoreline-access caveat. Source `aefc908` deployed and all five pages
      verified live; isolated build, 106 tests and rendered FAQ/link checks
      passed. All 132 held files preserved. Nov 20 newsletter follow-up:
      34 sent/delivered, 1 suppressed, no recorded bounce or complaint.
      Four ready briefs remain; Cabrillo H/L chart is next. See journal.

- [x] **Nov 19 heartbeat — reconcile Mora Road source disagreement.**
      Five guide notices and three FAQs now reflect the road table's Open
      row dated Nov 16 versus the general conditions page's storm-closure
      text (page updated Nov 17). Rialto's expired Oct 15 notice remains.
      No current route clearance or shared destination restoration inferred.
      Isolated build, 106 tests, 163 unchanged table rows, 23 rendered FAQ
      answers and 34 internal routes verified; all 132 held files preserved.
      Newsletter readback: 34 sent/delivered, 1 suppressed, no recorded
      bounce/complaint; server sent_at 13:07:20Z corrects the morning journal's
      ~18:45Z. Repeat late-event read Nov 20. See heartbeat journal.

- [x] **Nov 18 heartbeat — ready queue refilled after La Jolla.**
      Three bounded P1 briefs added from current GSC and article evidence:
      Oregon January high-water times, Cabrillo complete H/L chart, Pacific
      Grove stale October lead. Five independent writable assignments with
      sea-glass and Sunset Bay. La Jolla deployment verified; only operating
      records changed. See today's journal for explicit-UTC metrics and
      the six-event Brave exception sample; no app fix or suppression.

- [x] **Nov 17 heartbeat — independently verified Next security patch.**
      Source `2ead089`: Next/eslint-config-next 16.4.4 → 16.4.6;
      official registry/advisories independently confirmed the affected
      version. Production audit one moderate package entry → zero;
      fresh/committed-data builds, 106 tests, lint, 151-URL verification,
      local/mobile and live Finder/calendar-form checks pass. Production
      deployment 7862340435 succeeded 18:25:14Z. All 132 held files
      preserved; main installed dependencies synchronized. Morning January
      release also verified live. No content edit or newsletter send;
      La Jolla remains the next ready P1 item. See Nov 17 heartbeat journal
      for remaining development audit findings and operational gates.

- [ ] **Pending owner (now a 1-minute task): Request Indexing for
      `/tools/trip-picker/` only.** **Nov 30 weekly inspection:**
      `/tools/year-heatmap/` (first crawl Nov 25) and `/tools/golden-hour/`
      (first crawl Nov 28) are now **Submitted and indexed** with no
      on-page change since the Nov 16 lastmod fix — two of the three
      resolved inside the observation window, so no circuit breaker and
      no §2f off-site escalation yet. Trip Picker alone remains
      "Discovered – currently not indexed", never crawled; it keeps the
      same observation stance through the Dec 7 inspection, and the owner
      request below now applies to that single URL.
      **Nov 23 inspection and heartbeat readback:**
      `/tools/trip-picker/`, `/tools/year-heatmap/` and `/tools/golden-hour/`
      all report "Discovered – currently not indexed", with no last crawl.
      Trip Picker and Year Heatmap progressed from Nov 16's "URL is unknown
      to Google"; discovery is not crawling or indexing. Finder remains
      indexed, last crawled Nov 9. The three tools still await a fetch despite
      sitemap membership, abundant internal links from recently crawled top
      pages, clean robots/canonical,
      and the Nov 2 static-copy pass. The agent's GSC service account is
      read-only and cannot Request Indexing; the owner can, in Search
      Console → URL Inspection → Request Indexing, for each of the three
      URLs. The in-repo lever (honest tool-page lastmod in the sitemap)
      shipped Nov 16 as `739c9de`; the Nov 23 interim read confirms discovery
      only. Preserve the standing observation period: no additional on-page
      crawl changes before Nov 30. At that inspection, if still never-crawled,
      journal a circuit-breaker note and consider external-signal work (§2f off-site)
      instead of further on-page changes.

- [x] **Nov 15 heartbeat — ready queue refilled after the MLLW release.**
      Three bounded assignments added in P1: Puget Sound Nov–Dec charts,
      national January high-water table with its facts-generator prerequisite,
      and La Jolla current H/L chart/framing. Five writable assignments
      including sea-glass and Sunset Bay; no second refill needed Nov 16.
      Weekly inspection must still include Trip Picker and Golden Hour.
      Morning MLLW publication verified; no article or code changed here.

- [x] **(Done 2026-11-28 — both features rolled; WA done early in the same
      pass, teasers recomputed from the Nov 28 fact sheets, build + rendered
      hubs verified.)** After Nov 27: restore the Oregon hub's December feature. The OR
      `featuredRoundup` was rolled to the November 23–27 event on Nov 14
      and expires `2026-11-27`; without action the hub shows no feature from
      Nov 28. First run after Nov 27 (and before the Dec 22–26 series):
      recompute the December framing from that day's fact sheets and set
      `event: "December 22-26, 2026"`, `until: "2026-12-26"`, teaser
      refreshed. Companion deadline: the WA hub feature expires Nov 30
      (Nov 13 journal) — recompute its December feature before expiry too.

- [x] **Nov 10 operator — NPS notices converged; five guides updated;
      §2a refill complete.** Rechecked all three NPS pages per the Nov 9
      directive: the general conditions page (updated Nov 9) now also says
      Mora Road is closed, "due to storm damage", agreeing with the road
      report (Closed, Nov 9, no reopening date); the Rialto page still
      retains its expired Jul 31/Oct 15 construction notice. The five
      guides' "conditions page still says open" disagreement wording was
      therefore stale on the live site and was corrected same-run
      (checked-Nov-10 wording, cause attributed to the conditions page
      only). §2a refill done: `operator-2026-11-10-refill` block in P1
      adds three demand-backed briefs (WA king-tides §2b + Long Beach
      coverage, Cabrillo roll-forward, national guide lowest-tides
      section); queue back to five with sea-glass and Sunset Bay.
      §2b horizon note: the Nov 25 king-tide cluster enters the 14-day
      window Nov 11 — the WA/national briefs above are tomorrow's
      scheduled seasonal work. See the 2026-11-10 journal.

- [x] **Nov 9 heartbeat — correct Mora Road's new Closed status.**
      NPS's current-road-conditions page now lists Mora Road **Closed**,
      updated Nov 9, with no stated cause or reopening date. Replaced the
      older Open citations in the La Push, Washington overview, photography,
      storm-beachcombing and August Puget guides, including affected FAQs.
      The general conditions page still says Open; the Rialto page retains
      its expired Oct 15 construction notice. Kept that disagreement explicit
      and the August history separate. No route-clearance claim, shared
      destination restoration or tide-table change. Isolated build, 91 tests,
      rendered FAQ/schema/link checks pass; see journal for evidence.
      This current-access correction took priority over the planned queue
      refill. **Nov 10: only sea-glass and Sunset Bay remain ready; complete
      §2a's demand-backed refill before another editorial assignment.
      Done Nov 10 — see the operator-2026-11-10-refill block in P1.**

- [x] **Nov 12 wording correction — published after explicit owner approval.**
      Source `62b365e` corrects the exact approved sentence and adds regressions.
      The normal main push published `0ef1e56`; Vercel status succeeded at
      21:18:08 UTC and Production deployment `7749922796` at 21:18:09 UTC.
      Only the approved correction/tests and related handoff records shipped.
      All 132 held files remain byte-identical. The isolated aggregate build
      passed on locked Next 16.4.4: types, 93 tests, 12 stations × 6 months
      and 149-URL output verification. Earlier preview/recompute and lint
      checks passed. Prior publication denials are superseded by direct
      owner approval and verified publication, not bypassed.
      **Remaining before Nov 19:** newsletter visual review is unverified
      after the file-URL denial (not retried), and the actual issue still
      needs fresh-data rendering/recomputation plus all normal consent,
      suppression and adverse-event gates. Nov 12 stays skipped; no backfill,
      new send, test email, schedule or audience change was authorized here.
      **RESOLVED Nov 19: all remaining gates passed and the regular issue
      was sent.** Visual review completed over localhost (no file-URL
      route), actual issue rendered from Nov 19 data and recomputed against
      fact sheets, consent/suppression synced (4 added, 1 unsubscribed
      untouched), Nov 5 broadcast read back 0 bounced / 0 complained.
      Broadcast `ebd30056-5cc8-4331-bff2-20291c33d3f9` sent to 35
      subscribers with the approved `62b365e` wording. Nov 12 remains
      skipped, never backfilled. See the 2026-11-19 journal for the full
      gate record. Follow-up: Nov 20 read-only delivery check.

      **Historical Nov 5 newsletter finding — approval resolved locally Nov 12;
      publication completed as recorded above.** **Nov 12 operator: no owner approval was
      recorded by the Nov 12 run, so the Thursday send was SKIPPED per this
      hold and journaled. No broadcast, template, audience or suppression
      change was made. The item stays open: the next regular send (Nov 19)
      needs either the approved bounded correction or a fresh decision.**
      **Nov 10 heartbeat: HOLD the Nov 12 send
      unless the bounded correction below has explicit owner approval and
      passes the documented preview/recompute gates.** The morning journal's
      instruction to send the established template unchanged is superseded:
      standing template approval does not waive factual accuracy. If approval
      is absent, skip and journal the issue; do not send the known-inaccurate
      sentence, silently remove it, or use an unapproved replacement.
      This is an operator instruction, not a code-enforced sending lock.
      The historical sent HTML and pre-correction
      `scripts/newsletter/send-weekly.mjs:196` promised "every daylight
      window ... for the rest of the year." The picker ranks modeled lows
      in a selected range capped at 21 days; nighttime lows can appear.
      Live Nov 5 reproduction: Port Townsend, input Nov 6–Dec 6, returns
      Nov 6 at 8:22 PM / score 0 and a 21-day cap. This is separate from the
      Nov 4 web-summary correction, which is already live.
      **Approved and implemented locally Nov 12 in `62b365e` (historical proposal):** "Planning a trip?
      The Trip Picker ranks modeled low-tide windows for your chosen dates
      (up to 21 days); nighttime lows can appear."
      Preserve the existing link, computed tables, subject, signup flow,
      unsubscribe handling and other established-template content. Do not
      reopen the separate shared-vocabulary decision or expand this into a
      redesign. Owner wording approval and source publication are now
      resolved as recorded above; §6 blanket approval covers the
      established template only. Then make the bounded correction, add a
      regression for the annual/daylight-only promise, render/recompute in
      isolation without overwriting committed issues or held drafts, and
      verify the approved preview before the next regular send. This is a
      queued repair, not permission for a correction broadcast or a resend.
      Nov 5 status reconciled: 30 sent/delivered, 1 suppressed, no recorded
      bounces/complaints at the afternoon check; suppression untouched.
      Recheck adverse-event counts next operator run. See journal.
      **Nov 7 afternoon:** connected Resend recipient reads confirm
      30 sent/delivered, 1 suppressed, no recorded bounced/complained
      recipients. Read-only check procedure added to
      `docs-internal/resend-newsletter.md`; the morning endpoint 404 does
      not block that supported path. Template approval remains pending.

- [x] **Nov 4 heartbeat — short tool-summary accuracy correction.**
      Source `6c88e63` aligns the homepage arrival-rule/Trip Picker/score
      summaries and Trip Picker introduction/metadata with the actual
      model: nighttime lows can rank, and a later Good window is conditional.
      Two new regressions; fresh and committed-data builds on locked Next
      16.4.4, 91 tests, lint/types, 148 routes and responsive browser checks
      pass. Exact-SHA Production deployment verified 18:23:31Z; both pages
      checked live. Morning family-guide work, all 132 held files, tool
      logic, links, titles, signup flows and generated data preserved.
      Factual maintenance only; no conversion experiment or verdict.

- [x] **2026-11-02 later heartbeat — tool-explainer accuracy correction.**
      Source `24c641f`: Trip Picker can rank nighttime lows and does not
      guarantee a later Good window; Golden Hour daylight overlap does
      not guarantee daylight at the low or visible sunlight. Preserved
      today's new links, tool behavior, titles and signup flows. Two new
      regressions; isolated fresh/committed-data builds, 87 tests, lint,
      types, 148 routes and browser examples pass. Exact-SHA Production
      deployment succeeded 18:30:11Z; both explanations verified live,
      all 12 station files unchanged. Next: recrawl evidence, not a
      premature conversion verdict. See journal.
- [x] **2026-11-02 heartbeat — bounded dependency-security patch.**
      Source `a216d3a`: Next/eslint-config-next 16.4.4 and DOMPurify
      3.4.17; production audit two critical package entries → zero.
      Fresh/committed-data builds, 85 tests, lint, types, 148 local routes
      and Finder ZIP/calendar-form browser checks pass. Static export
      limits relevant server-side exposure; no live compromise claim.
      Exact-SHA Production deployment verified at 11:20:15Z. Existing
      December rollout and all 130 held files preserved. See journal.
- [x] **2026-11-02 afternoon — crawl-path pass shipped (`0ebe510`).**
      Links from the top-5 guides already existed, so the pass added
      static explainer sections to the two unindexed tool pages (Trip
      Picker ~250 → 484 words, Golden Hour ~250 → 533) plus one
      non-duplicate Golden Hour link each from the WA and OR king-tide
      guides. Mechanics sourced from component code; no tide numbers.
      Verdict input: do the two tool URLs show a first crawl in next
      week's inspect sample? See journal.
- [x] **Golden Hour overdue crawl review completed Nov 2.** Exact URL
      inspection remains Discovered — currently not indexed, no last
      crawl; Oct 12–31 exact-page GSC query has no returned rows.
      No conversion judgment or experiment extension. Next crawl-path
      pass should inspect Golden Hour, Trip Picker and La Push guide
      links from indexed high-traffic guides; avoid duplicating the
      Oct 12 national-guide → Golden Hour link. Indexing still unresolved.

- [x] **2026-11-02 — December rollover shipped (`00de933`), §2c gate passed.**
      GSC evidence (stronger than the Bing site: check used Oct 1): November
      month pages indexed and clicking in Oct 4–31; December dailies present
      for all 12 stations; verify-output 12 x 6 months, 148 sitemap URLs.
      Operator gap Oct 23–Nov 1 acknowledged in journal: Oct 29 newsletter
      was not sent (latest broadcast remains Oct 22 `3acc9477`); no catch-up
      send — next issue Thursday Nov 5. Golden Hour review (was due Oct 26)
      completed by Nov 2 heartbeat above; still unindexed. Weekly inspect: 24/30
      indexed; `/tools/trip-picker/` unknown to Google → §2f candidate:
      contextual links from the king-tide pages (current top surface) into
      Trip Picker and the Finder. §2b watch: November king-tide cluster
      peaks Nov 25 and enters the 14-day horizon ~Nov 11 — refresh the
      king-tide roundups then. January 2027 rollover gate: check
      December-batch indexing ~Dec 1.

- [x] **2026-10-21 heartbeat — restore the ready queue (§2a), docs only.**
      Morning Glass Beach work is verified live and not repeated. Two ready
      briefs remained, below the three-item floor. Added three bounded
      maintenance assignments below: sneaker-wave timing claims, promotion
      of the existing trip-planning finding, and the stale family guide.
      Queue now holds five including sea-glass and Sunset Bay. Fresh GSC
      supports the sneaker-wave page; the other two have no observed page
      or exact-page query rows and are factual repairs, not proven demand
      opportunities. No article, generated data, title or gate changed.

- [x] **Oct 18 Fitzgerald correction — automatic deployment verified Oct 19.**
      Heartbeat independently confirmed Production deployment `7158136993`
      succeeded Oct 18 at 17:30:47Z for `8a5c0bb`, a verified descendant of
      `47fad24`. Direct live HTML and today's browser both show the corrected
      lead/FAQ; the old whole-event claim is absent. No owner intervention,
      manual release or access change is needed. Historical blocker:
      Source/checker commit `47fad24` is on origin/main; at 17:29:15Z the
      live guide still served the old lead, and GitHub had no deployment or
      status for the SHA. Last recorded Production was morning `c470667`.
      Vercel detail page requires login; no manual release or access change
      authorized here. Check a successful deployment containing `47fad24`
      and direct live lead/FAQ/schema before marking published. If automatic
      delivery remains absent, owner inspection of Vercel/integration is
      needed. This outranks the next indexing/editorial action until resolved.

- [x] **2026-10-19 heartbeat — refill the ready-now queue (§2a), docs only.**
      Morning WA verification consumed the third Oct 16 brief, leaving two.
      Added three bounded factual-maintenance briefs below: remaining WA
      daylight/arrival claims, tide-table example/score semantics, and Glass
      Beach's passed remaining-window framing. Queue restored to five.
      Existing query clusters already have pages; no duplicate article or
      new conversion/title experiment. Morning tables and corrections stand;
      the WA follow-up addresses separately verified prose/arrival defects,
      not a repeat of that numerical verification. See heartbeat journal.

- [x] **2026-10-18 heartbeat — correct Fitzgerald hours/access inference.**
      `47fad24` preserves the morning roll-forward and all four tables, but
      corrects its claim that Oct 25's whole event fits before closing:
      2:50–7:15 PM overlaps the 6 PM close for 3 h 10 min, ending 75 minutes
      afterward. Lead/FAQ now separate modeled intervals, posted hours,
      daylight, walking time and actual reef access; deepest-low ranking is
      explicitly July–December, not a full year. Score description corrected.
      Dated read-only checker, isolated build, 79 tests, lint, desktop/390px
      layout and calendar/ZIP controls pass. No table, title, generated data,
      signup variant or owner-held file changed. Source/checker are pushed;
      publication remains unverified as noted above. See heartbeat journal.

- [x] **2026-10-17 heartbeat — correct GSC report completeness and dates.**
      `42f3cbf`: exactly N inclusive Pacific dates, explicit Web/final filters,
      pagination before opportunity filtering/ranking, visible fetched/display
      counts and API limits. Final-date coverage is reported without zero-fill.
      Live flywheel check fetched 599 rows rather than the old first 100; zero-
      click Oregon opportunities are visible. These queries already have pages.
      Fourteen regressions added to postbuild; 79 total tests, isolated full
      NOAA-refresh build, output checks and lint pass. Morning Acadia work and
      all 128 held files preserved. See heartbeat journal for release/evidence.

- [x] **2026-10-16 heartbeat — reconcile Mora Road access notices.**
      NPS's road-status page explicitly lists Mora Road Open, updated Oct 15;
      older conditions (Oct 13) and Rialto (Jul 31) pages retain the construction
      notice ending Oct 15. `536a635` updates the five affected guides, removes
      the La Push title's blanket closure claim and separates historical August
      access from current status. Road access is not verified beach/trail or
      Hole-in-the-Wall passage. Shared destinations, generated data, all 21
      tables and signup gates unchanged. See the heartbeat journal for release
      verification and the source-convergence follow-up below.

- [x] **2026-10-16 — refill the ready-now queue under §2a.**
      **Done 2026-10-16:** three new demand-backed briefs added under the
      `refill-2026-10-16` block in P1 (Acadia roll-forward, Fitzgerald
      roll-forward, Washington king tides pre-season verification), each
      with its GSC evidence (Sep 16–Oct 14 window) and staleness premise
      verified in the article text today. With sea-glass and Sunset Bay
      still open, the ready-now queue holds five items — above the floor.
      No article shipped today; refill was the primary action.
- [x] **2026-10-15 — unaided refresh and existing operator work verified.**
      Run `38683318333` started 04:47:30Z and pushed `f610aba` at
      04:49:58.499Z; all 12 live station JSONs match. Originating cron
      unknown, so no slot identity/delay inferred. Today's broadcast
      confirmed sent; Seattle August closure independently checked at
      1 click / 77 post-retitle impressions. Neither repeated. Mora Road
      remains unconfirmed open; recheck Oct 16. See the heartbeat journal.

- [x] **2026-10-13 — refresh recovered; scheduler mitigation deployed.**
      No scheduled refresh had landed by 12:04Z; dispatched
      recovery run 38394637010 (green, `cd0c065`, live data verified) and
      added 00:17 + 02:47 UTC cron slots (`6616586`). Oct 14's unaided
      validation below passed; later skips alone are not new-slot validation.
- [x] **2026-10-14 — validate six-slot refresh without manual help.**
      **Passed Oct 14 heartbeat:** scheduled run `38514257499` started
      04:59:35Z and pushed `f47943b` at 05:02:40.402Z, before 12:00Z.
      All 12 live station JSONs matched the committed refresh. Originating
      cron expression unavailable; no per-slot delay inferred. One-day
      validation only: continue checking actual unaided arrival daily.
      Confirm a scheduled run produces the Oct 14 refresh on origin/main
      before 12:00Z and that all 12 live station files match it. Capture
      actual start/push times and the triggering cron expression when
      available; do not infer slot identity from firing order. If no refresh
      has landed by the operator session, follow §0.3's one recovery run.
      Oct 13 heartbeat synchronized the stale four-slot playbook with the
      six-slot workflow; no additional workflow edit or dispatch.

<!-- heartbeat-2026-10-12:start -->
- [x] **2026-10-12 heartbeat — weekly indexing and one contextual path.**
      Morning NOAA recovery and homepage correction already completed.
      Submitted-page GSC report: 85 indexed / 51 Discovered of 136;
      deterministic 40-URL inspection: 27 indexed / five Discovered /
      eight unknown. Uncrawled guides/tools trigger section 2a-prime.
      Added national king-tide guide -> Golden Hour in low-water planning
      context only; no title, table, gate, experiment or data changes.
      All 65 tests and output checks pass; see journal/evidence directory
      for deployment status and source/report discrepancy. Review crawl
      status Oct 26, without claiming link-caused indexing or uplift.
      **Nov 2 review:** still Discovered, no last crawl; see new entry above.
<!-- heartbeat-2026-10-12:end -->

<!-- heartbeat-2026-10-11:start -->
- [x] **2026-10-11 heartbeat — §2a ready-now queue refill, docs only.**
      Morning Port Orford correction already shipped (`0a7d012`); not
      repeated. Sea-glass and Sunset Bay were the only two ready briefs.
      Added three bounded assignments below, restoring five: storm-guide
      numerical/daylight review, Cabrillo and Pillar Point. Leading GSC
      clusters already have pages; these are factual-maintenance briefs,
      not three uncovered keyword opportunities or new experiments.
      Storm's existing P2 consumer finding is promoted into one executable
      article brief, not duplicated as a second implementation task. No
      article, code, generated data, title or gate changed. Held files remain
      untouched. See today's heartbeat journal for health and metrics.
<!-- heartbeat-2026-10-11:end -->

<!-- heartbeat-2026-10-09:start -->
- [x] **2026-10-09 heartbeat — §2a ready-now queue refill, docs only.**
      Morning Yaquina roll-forward and subsequent dusk-arrival correction
      are already live (`093ca30` / `da8af54`); neither repeated here.
      Two writable briefs (sea-glass, Sunset Bay) are BELOW the three-item
      floor, correcting the morning journal's contrary sentence. Added
      three bounded maintenance briefs below; queue is now five. Fresh
      GSC leaders already have matching pages, so this is not a claim of
      three uncovered keyword clusters. No public content or experiment
      changed; owner-held patches, drafts and evidence remain untouched.
      See today's heartbeat journal for current metrics and health checks.
<!-- heartbeat-2026-10-09:end -->

- [x] **Oct 6 browser finding — Finder retains ended same-day windows.**
      **Done 2026-10-07** (`2130d92`): eligibility = window not yet ended,
      visitor-clock anchored (minute tick, floored at generatedAt); Finder +
      Golden Hour; five fixed-clock regression tests. Month tables, heatmap
      and explicit-date Trip Picker unchanged.
      Reproduced on production before today's dependency release and on
      the isolated candidate: Seattle's Oct 6 7:51 AM low / 8:45 AM
      window end still appears as "best available" after 10:16 AM Pacific.
      `finder.tsx` and shared `synthesis()` anchor their forward filter to
      `data.generatedAt`, not the visitor's current time. Prioritize a
      bounded fix next: define consistent future/ongoing-window eligibility
      for summary, cards and chart; preserve historical month tables and
      explicit-date Trip Picker behavior. Add fixed-clock regression tests
      for before/within/after a window, overnight windows and stale data.
      No Finder code changed in the Oct 6 dependency-only heartbeat.

<!-- heartbeat-2026-10-05:start -->
- [x] **2026-10-05 heartbeat — §2a ready-now queue refill, docs only.**
      Morning Oregon roll-forward already shipped (`df2d7c7`); two writable
      briefs remained. Added three bounded factual-maintenance assignments
      below: residual Oregon superlatives first, Washington's expired
      September premise, and Yaquina Head's July/August premise. Five ready
      assignments including sea-glass and Sunset Bay; these are not three
      uncovered keyword clusters. No public correction shipped in this
      heartbeat. Held articles/drafts/evidence packets remain untouched.
      See journal for fresh analytics, indexing/readout qualifications,
      browser/data checks and retained owner gates.
<!-- heartbeat-2026-10-05:end -->

<!-- heartbeat-2026-10-03:start -->
- [x] **2026-10-03 heartbeat — §2a content-queue refill.** Morning operator
      completed East Coast (`a0f99ae`), leaving only sea-glass and Sunset
      Bay writable. Added three independently scoped maintenance briefs
      below after fresh GSC and current-source/data checks; queue now five.
      Leading uncovered-keyword investigation found existing matching
      pages, so this is factual maintenance, not three new keyword pages.
      No article, title, gate, data or experiment changed in this run.
      Latest final GSC date remains Sep 29; see journal for exact windows,
      query visibility, health evidence and retained owner gates.
<!-- heartbeat-2026-10-03:end -->

<!-- heartbeat-2026-10-02:start -->
- [x] **2026-10-02 heartbeat — residual dependency patch** (`4565126`).
      Only three lock records: DOMPurify 3.4.14→3.4.16, brace-expansion
      1.1.18→1.1.21 and 5.0.9→5.0.12. Both full/production audits zero;
      fresh + committed-data builds, 56 tests, lint, TypeScript, 136 route
      checks and desktop/mobile Finder/calendar-gate checks passed. No
      manifest/app/content/data changes or owner-held edits included.
      See journal for deployment and analytics evidence.
- [x] **136-URL IndexNow catch-up verified:** today's actual NOAA refresh
      submitted all 136 URLs with HTTP 200 at 10:46:38.972Z; later skip
      runs did not resend. Morning golden-hour refresh not duplicated.
      Three writable content briefs remain; no refill needed today.
<!-- heartbeat-2026-10-02:end -->

<!-- heartbeat-2026-10-01:start -->
- [x] **2026-10-01 heartbeat — bounded Next security patch** (`1311358`).
      Next + eslint-config-next 16.3.3 → 16.3.6 only. Fresh and committed-data
      builds, 56 tests, lint, TypeScript, 136 HTTP destinations and responsive
      tool/gate checks passed. Critical Next audit finding removed; low
      production DOMPurify and high development brace-expansion remain.
      See journal for release verification; owner-held files preserved.
- [ ] **Owner reconciliation still required: exit prompt retirement.**
      Oct 1 lifetime deadline result is 93 impressions / 2 signups, below
      the recorded Aug 31 owner's <100 retirement threshold. Morning
      operator's keep-live instruction conflicts with that record; no new
      owner override found. Do not call all four Oct 1 gates closed. No
      removal/restart/extension in this heartbeat; resolve the authority
      conflict explicitly before altering the surface.
- [x] **Readout coordination corrected:** morning's Seattle-guide readout
      is separate from the Sep 17 month-template retitle. Exact monthly
      readout now recorded below; Seattle August gets its sole extension
      to Oct 15. No new title or conversion variant. Morning newsletter and
      November rollout not duplicated. DDG visibility is not independent
      proof of Bing's exact index gate; retain engine-specific evidence.
<!-- heartbeat-2026-10-01:end -->

<!-- heartbeat-2026-09-30:start -->
- [x] **2026-09-30 heartbeat — Pacific Grove daylight-at-low correction**
      (`b06865b`). Rechecked all 82 remaining-2026 modeled windows; Dec 24
      5:06 PM low is about nine minutes after 4:57 PM sunset. Five of the
      deepest eight qualifying lows are after sunset, now labeled. Preserved
      original tide-table numeric cells, title/date/description/gates;
      updated lead/FAQs/framing and the dated species snapshot. Build,
      56 tests, numerical/schema/33-link checks and desktop/mobile gate
      checks passed. See journal for release and analytics evidence.
- [x] **Oct 1 coordination — all four gates closed 2026-10-01:**
      (1) Newsletter sent: Broadcast `628090be-9cee-4fff-8522-ebd6f8521749`
      to 15 subscribers, quiet-week template, recompute-checked (75 windows
      Oct 1–7, none ≥60, least-bad Port Townsend Oct 5 verified).
      (2) November rollover shipped (`840d612`): Bing-index gate passed via
      DDG site: check (8/12 October pages), config-only commit, 136 sitemap
      URLs live. December gate: check November-batch indexing ~Nov 1.
      (3) Exit prompt at deadline: lifetime 93 impressions / 2 exit-intent
      signups (Jul 27–Oct 1). Experiment stays closed-unmeasurable; prompt
      left live (costs nothing); keep-vs-remove is an open OWNER decision —
      operators do not re-query on a schedule or remove it unilaterally.
      (4) Month-title readout: KEEP — page 11cl/373impr/6.89 pre vs
      15cl/351impr/5.80 post; park cluster 0 → 3 clicks; package-level
      attribution, no follow-on experiment. See 2026-10-01 journal.
<!-- heartbeat-2026-09-30:end -->

<!-- heartbeat-2026-09-29:start -->
- [x] **2026-09-29 heartbeat — storm guide active-closure correction**
      (`caddde3`). Removed the unqualified current Rialto/Hole-in-the-Wall
      destination pointer; added the NPS Mora Road July 8–Oct 15 closure
      notice and a La Push guide link. Scheduled construction end is not
      verified reopening. Current station list remains Second/Third Beach,
      not an access assurance. Tide tables/FAQs/title/gates untouched;
      isolated build, 56 tests, 42 links, desktop/mobile notice and linked
      calendar-gate checks passed. See journal for live-release evidence.
- [x] **Next run: complete §2a refill; only two writable briefs remain.**
      **Done 2026-09-30 operator:** all three Sep 29 candidates validated
      against current source and confirmed stale; three bounded maintenance
      briefs added at the top of P1 (see operator-2026-09-30-refill block).
      Queue back to five writable: East Coast, Sunset Bay + the three new
      briefs. Fresh flywheel 28 found no uncovered query cluster ≥ threshold:
      Fitzgerald chart cluster (266 impr / pos 8.8, 5 clicks) and king-tide
      2026 variants land on pages already serving the intent; `glass beach
      port townsend tide chart` (23 impr / pos 13.1) has its chart since
      Sep 22, readout pending. Sep 30 `inspect 60` comparison run same
      session — see 2026-09-30 journal. Owner-held Haystack and minus-tide
      local patches untouched. Original item:
      Today's operator completed July roundup; East Coast and Sunset Bay
      are ready, November preview is not, and two owner-held patches are
      not writable assignments. The refill investigation was superseded by
      the active closure contradiction above; no completed refill claimed.
      Candidates to validate, not three new keyword briefs: Pacific Grove
      daylight-at-low framing (GSC Aug 31–Sep 27: 0 clicks / 51 impressions /
      pos 8.29); golden-hour calendar still calling August 10–13 remaining
      (0/18/5.11); sea-glass timing still presenting 940/535 as annual totals
      (0/11/7.18). No query rows revealed for these pages. Preserve existing
      content/title work and owner holds; coordinate Sep 30 inspect-60 and
      Oct 1 newsletter/month/owner gates, do not duplicate them early.
<!-- heartbeat-2026-09-29:end -->

<!-- heartbeat-2026-09-26:start -->
- [x] **2026-09-26 heartbeat — Washington qualification correction.**
      Live QA of today's operator release found "only the outer coast
      qualifies" contradicted the same page's Port Townsend Oct 5 window
      (39 daylight minutes, above the 30-minute definition). Corrected the
      lead, FAQ, comparison cell and framing to 13 remaining minus-tide
      windows at La Push / one at Port Townsend / none at Seattle; separately
      identified lows before sunrise or after sunset. Removed unsupported
      "headlamp-adjacent" outing language and scoped the maximum claim to
      the three covered stations. Tables/title/description/gates retained.
      Content commit `ca20284`; isolated build, 56 tests, 33 internal links,
      FAQ schema and 1280/375px calendar-gate checks passed. See journal.
- [x] **Next run: §2a queue refill before another routine article.**
      **Done 2026-09-27 operator:** evaluated all three candidates against
      current sources and fresh Aug 28–Sep 25 GSC (page-level plus
      query-by-page; none of the three reveals query rows, so evidence is
      page-level exposure only). All three staleness claims confirmed in
      source; three bounded maintenance briefs added at the top of P1.
      No uncovered query cluster ≥ threshold exists: Fitzgerald chart
      (264 impr / pos 8.8), king-tide variants, and Acadia/Bar Harbor
      chart intents (pos 13–25) all land on pages that already serve the
      intent (Acadia guide's inline H/L shipped Sep 20; next chart roll
      ~Nov 1). Queue now holds five writable items: Sunset Bay (ready),
      La Jolla (opens Sep 28), and the three briefs below. See journal.
      Original item: Only Sunset Bay is independently ready now; La Jolla opens Sep 28,
      while Haystack and minus-tide explainer are owner-held local work.
      Today's refill investigation was superseded by the live factual
      contradiction above; no refill is claimed. Fresh Aug 28–Sep 24 GSC
      still shows leading chart/king-tide queries already covered. Candidate
      maintenance to evaluate, not three approved keyword assignments:
      summer-dawn explainer 2 clicks / 108 impressions / pos 5.71 (old
      535-window/full-year framing); July roundup 0/21/5.38 (August still
      called next); East Coast explainer 0/17/5.47 (period/daylight scope).
      Compare current source and query-by-page evidence before turning these
      into bounded briefs. Do not duplicate recent charts or publish held work.
      Sep 28 exact seven-target crawl check and Sep 30 `inspect 60` remain;
      Oct 1 is Thursday newsletter day AND the owner exit-prompt deadline /
      November-rollover checkpoint. Coordinate those gates, do not act early.
<!-- heartbeat-2026-09-26:end -->

<!-- heartbeat-2026-09-22:start -->
- [x] **2026-09-22 heartbeat — ready-now queue refilled (§2a), docs only.**
      Glass Beach shipped this morning, leaving only Seattle snippet and
      Sunset Bay independently writable now. Added three bounded maintenance
      assignments below from fresh GSC page exposure and verified stale
      claims: minus-tide explainer, tide-table explainer, Washington comparison.
      This restores five ready-now assignments; they are not three newly
      discovered query clusters. Large chart/king-tide clusters already have
      recent work or pending readouts, so no duplicate pages/retitles queued.
      Haystack remains implemented locally and awaiting explicit publication
      approval; La Jolla opens Sep 28. The Sep 21 notes were committed by
      today's operator, superseding their historical "uncommitted" status.
      Live Glass Beach desktop/mobile, 40-row chart, calendar gate and October
      navigation verified. Preserve Sep 24 newsletter, Sep 28 crawl checkpoint,
      Sep 30 indexing comparison and Oct 1 owner/month gates.
<!-- heartbeat-2026-09-22:end -->

<!-- heartbeat-2026-09-21:start -->
- [x] **2026-09-21 heartbeat — operational handoff corrected locally.**
      Today is Monday Sep 21; the next Thursday newsletter ritual is
      **Sep 24, not Sep 25** (Friday). This supersedes the morning journal's
      weekday/date labels; no newsletter action or schedule mutation today.
      Three assignments are independently ready now: Seattle snippet,
      Glass Beach chart, Sunset Bay. Haystack is already implemented locally
      and awaiting owner publication approval; do not duplicate or publish
      it through another change. La Jolla opens Sep 28, not this week.
      Preserve the Sep 28 crawl checkpoint and Oct 1 owner/month gates.
      Completed missing live homepage QA: 1280/375px layout, all eight
      section links, keyboard focus, Trip Picker and calendar gate passed.
      Owner's article and evidence packet preserved. Heartbeat changes are
      journal/backlog notes only, uncommitted; no push or deployment.
<!-- heartbeat-2026-09-21:end -->

- [x] 2026-09-21: **Weekly `inspect 40` failed the one-third test again →
      §2a′ homepage crawl path shipped (798c7d5) + §2a refill.** Sample:
      20 Submitted-and-indexed / 19 Discovered-never-crawled / 1 unknown
      (/embed/). Every guide that received Sep 13–14 contextual article
      links (best-time-to-go, sneaker-wave, best-tide-pools-OR/CA,
      how-low) is STILL never-crawled a week later; /data/ and /embed/
      stay uncrawled despite site-wide footer/nav links, so boilerplate
      links earn nothing here. Escalated per the Sep 14 plan: the homepage
      (last crawl Sep 19, previously zero in-body guide links) now carries
      a "Know before you go" section with contextual links to
      best-time-to-go, how-low, sneaker-wave, Trip Picker, OR + CA
      comparisons and Cabrillo. Pointer copy has no tide numbers or
      stale-able dates. **Recheck at the next weekly inspect (~Sep 28):**
      exact-URL inspect those seven targets; if still never-crawled after
      a homepage path, treat as Google-side crawl-budget lag, stop adding
      link passes, and let the ~Sep 30 `inspect 60` comparison judge it.
      Refill: three demand-backed P1 items added below (Glass Beach chart
      equity, Haystack Rock roll-forward, La Jolla remaining-dates
      verification) — queue back to 5 writable with Seattle equity and
      Sunset Bay. Checked and NOT re-added: Fitzgerald chart cluster
      (chart + title shipped Sep 17, pos 8.9 with clicks), bare "king
      tides 2026" (Sep 11 schedule section, readout ~Oct 5), Puget chart
      (rolled Sep 19), Acadia chart cluster (chart shipped Sep 20).
- [x] 2026-09-19: **Queue refilled from demand (§2a) — five writable items
      again.** At session start only Acadia inline H/L and Sunset Bay were
      writable (<3 → refill outranks everything). Fresh `flywheel 28`,
      full 314-row query dump and query→page mapping (GSC Aug 20–Sep 17)
      found three demand-backed assignments, added to P1 below: (1) Port
      Townsend generic tides/chart cluster (~55 impressions, pos 20–42,
      landing on the station page, not the guide); (2) Seattle "low tides
      2026" schedule intent (~48 impressions, pos 5–8, 0 clicks on the
      Constellation guide); (3) Puget Sound chart page September→October
      roll (its charts go stale Oct 1; Fitzgerald's equivalent rolled
      Sep 17). Checked and NOT re-added: king-tide clusters (national/WA/OR
      pages hold pos 7–9.5; bare-2026 schedule section shipped Sep 11,
      readout pending), Fitzgerald chart (rolled Sep 17), La Push/Olympic
      chart queries (~12 impressions landing on the archived 2026-08 month
      page — tiny demand, journaled, no page); `seaside clam tides` ignored
      per the shellfish blocklist. No article or production code changed in
      this refill.
- [x] 2026-09-15 heartbeat: **Ready-now queue restored to five items.**
      After the operator completed Constellation Park, only Acadia inline
      H/L and Sunset Bay were writable now. Fitzgerald is explicitly held
      until late September; a generic conversion pass is not a P1 content
      assignment. Fresh `flywheel 28` / `queries 28` plus exact Aug 17–Sep 13
      query+page data found the leading chart/king-tide clusters already
      covered. Do not manufacture overlapping pages or repeat their retitles.
      Added three concrete, demand-informed freshness assignments below:
      Oregon calendar, Port Townsend/North Beach, and La Push. Each existing
      guide still presents passed September dates as upcoming. This is a
      maintenance refill, not three newly discovered uncovered SEO clusters.
      The five ready-now items are those three plus Acadia and Sunset Bay;
      no article or production code changed in this refill.
- [x] 2026-09-14: **Queue refilled (§2a) + weekly `inspect 40` run — result
      flipped the day to §2a′ crawl paths.** Refill: three demand items added
      to P1 below (national print view, Fitzgerald October chart roll-forward,
      Constellation Park equity), bringing the nominal queue to 5 with Acadia
      inline H/L and Sunset Bay (4 writable then; Fitzgerald was future-dated).
      Two hypothesized items were already shipped
      and were NOT re-added: the Puget page already titled "Puget Sound Tide
      Chart 2026" (Sep 9) and the Seattle guide already titled "Constellation
      Park Tide Pools 2026" (Sep 8). Inspect 40 of 124: 20 indexed / 14
      discovered-never-crawled / 6 unknown — 50% unindexed, so §2a′ made
      crawl paths the primary action (see JOURNAL 09-14). Exact-URL checks:
      Oregon king-tides guide still Discovered–never crawled (inbound links
      shipped only Sep 13 — recheck next weekly pass before escalating);
      Glass Beach INDEXED Sep 13 (crawled 14:03Z, 1 day after Sep 12 publish);
      Finder indexed (crawled Sep 2). Trip Picker, /data/, /embed/ remain
      never-crawled despite existing inbound links.
- [x] 2026-09-11: **Content queue refilled from demand (§2a).** Ran fresh
      `flywheel 28` + `queries 28` and added three qualified P1 items, each
      with cluster, impressions, position and target: (1) Glass Beach Port
      Townsend NEW page — investigated per the note below: the PT guide
      covers Fort Worden/North Beach only, no Glass Beach mention anywhere
      except a stray line in king-tides-washington-2027, so a separate page
      is justified; (2) "king tides 2026" schedule section on the national
      page (~140 impressions across the bare-2026 cluster, 0 clicks on the
      81-impression head query); (3) Oregon king-tides retitle to
      2026 & 2027, mirroring WA's pattern. Fitzgerald/Puget chart work
      correctly excluded as done. Refill brought the queue to 5 writable
      items (3 new + Acadia inline H/L + Sunset Bay refresh). The later
      Sep 11 heartbeat completed the national schedule, leaving 4.
- [x] 2026-07-06: **$pageview CAPTURE FIXED** (commit 1e88dbc) —
      `capture_pageview: true` → `"history_change"` in src/components/analytics.tsx.
      Root cause (verified in posthog-js 1.396.5 source): the History API monitor
      that records soft (pushState) navigations is gated on
      `capture_pageview === "history_change"`; with bare `true` it is disabled, so
      on this Next.js static export only hard page loads emitted a $pageview and
      client-side route changes emitted none (that is the "zero capture requests
      on route change" symptom). NB: the earlier "0 all-time" was pre-proxy-fix;
      by 2026-07-06 hard-load pageviews were already landing (4 all-time). Verified
      end-to-end: fix present in the deployed bundle; a live pushState soft-nav to
      /guides/ then /tools/ produced a /i/v0/e/ capture POST (200) and both
      $pageview events landed in PostHog within seconds (they would not have with
      `true`). Two test pageviews (/guides/, /tools/, ~08:14 ET 07-06) are from
      this verification — filter them from today's metrics.
- [x] 2026-07-05: PostHog /ingest proxy outage FIXED (commit 2159b6e) — the
      same-origin proxy 404'd all ingestion endpoints under output:"export" +
      trailingSlash, so zero events reached PostHog from the 2026-07-03 domain
      migration until this fix. Now posts direct to us.i.posthog.com; $pageleave
      + custom events verified landing. NOTE: this invalidates the earlier
      "PostHog fully wired (capture live)" item below — capture was dark.
- [x] 2026-07-03: Verify Pages deploy serves /tidewindow/ correctly — homepage
      renders live windows, automation disclosure intact, /data-json/index.json
      valid; no 404s.
- [x] 2026-07-03: Confirm IndexNow returns 200 in daily-refresh logs — "submitted
      83 URLs — HTTP 200".
- [x] 2026-07-03: PostHog fully wired (capture live + agent query key saved).
- [x] 2026-07-23: NEWSLETTER GO-LIVE COMPLETE — first Broadcast
      7883454d-0ac2-4b75-a1f6-78483a4b15e5 sent 12:07Z to 1 subscriber
      (Jul 23–29 issue, 22 Good+ windows); signup copy flipped site-wide to
      "Sent every Thursday" (commit 5a51925). Weekly Thursday send is now a
      standing ritual: sync-audience → dry-run → recompute-check → send.
      History (runbook: docs-internal/resend-newsletter.md):
      1) [x] 2026-07-05 scripts/newsletter/sync-audience.mjs — HogQL-exports
         distinct newsletter_signup emails from PostHog (host-filtered; shared
         project), upserts additively into Resend Audience "Minus Tide Alert"
         (created via API, id ff50e851-e711-4ad6-b861-5774682c8d5a, empty as
         expected — 0 signup events). Never touches existing/unsubscribed
         contacts. Verified against both live APIs.
      2) [x] 2026-07-05 scripts/newsletter/send-weekly.mjs — composes the
         weekly digest per region from public/data-json (best Good+ daylight
         window per station, species via iNat facts, prediction disclaimer,
         Resend unsubscribe placeholder). --dry-run renders to
         docs-internal/newsletter-drafts/ with zero network calls; sending
         requires --send AND --owner-reviewed AND a non-empty audience (all
         three gates verified live; sample issue committed).
      3) [x] 2026-07-23 SENT. **OWNER APPROVED 2026-07-19** ("proceed with what you see fit";
         recorded in JOURNAL) — all gates cleared. First send is the REQUIRED
         primary of the **Thursday 2026-07-23 run** (chosen over a same-day
         send because the Jul 19-25 week is neap-thin — 0 Great, nothing in
         the subscriber's CA — while Jul 23-29 renders 22 Good+ windows):
         sync-audience, then send-weekly.mjs --send --owner-reviewed, then
         flip EmailSignup blurbs + /newsletter/ page from "starting this
         season" to live, journal the Broadcast id.
      4) [x] 2026-07-19: Weekly cadence set — send day is Thursday.
- [x] 2026-07-05: Resend Receiving MX now "verified" (GET /domains/b06d98e7-…
      shows domain verified with DKIM, SPF MX+TXT, and Receiving MX all
      verified; recorded in docs-internal/resend-newsletter.md).

## P1 — content queue (one per day max; ≤5/week)

<!-- operator-2026-12-28-refill:start -->
**Dec 28 operator refill — three ready assignments.** The queue held two
open writeable items (Pacific Grove, Pillar Point), below §2a's three-item
floor. Fresh `flywheel 28` / `queries 28` / `pages 28` reads cover
**Nov 29–Dec 26 inclusive Pacific dates, Web/final** (1,908 disclosed API
rows; displayed rows are top-40 per report, so absent rows are not proof of
zero). All three targets are existing URLs whose 2026-scoped titles, leads
or charts expire at the year boundary (Jan 1, four days out); no new
competing URL, no title/conversion experiment beyond honest year-scope
maintenance. Selected query subtotals are property-wide, not query-by-page
attribution. Small totals do not predict a traffic gain. Fact-sheet
readiness verified Dec 28: every station sheet carries `jan_2027`,
`daily_extremes_current_and_next_month` and the Oct26–Mar27 king-season
fields, so each brief is writeable this week without pipeline changes.
Owner-held working-tree files remain excluded as targets.

- [x] **Port Townsend — DONE 2026-12-29** (`c6f6919`): complete January
      2027 chart added from same-day facts (58 lows/58 highs, 17
      after-sunset minus tides, deepest −2.88 ft Jan 21), title/
      description rolled to 2027 with the §5 baseline recorded in the
      journal, zero-daylight-2026 and first-Good-2027 (Feb 15) claims
      re-verified over the complete committed range, Fort Worden /
      Discover Pass / Jefferson County sources re-fetched (unverifiable
      processing-fee clause cut), December chart archived in place, and
      the Glass Beach companion line updated to the Jan 31, 2027 end
      date. Original brief follows.

      **Port Townsend — roll the 2026 chart promise into January 2027.**
      Target existing `port-townsend-fort-worden-tide-pools-2026` (title
      "Port Townsend Tide Chart 2026…"; Dec 4 refresh charts Dec 4–31
      only). Flywheel cluster, all zero clicks: `port townsend tides`
      **107 impressions / position 10.4**; `tides port townsend`
      **52 / 9.0**; `low tide port townsend` **22 / 9.1**. Subtotal
      **0 clicks / 181 impressions**. Guide absent from the top-40 page
      rows; month pages 2026-12 **4 / 54 / 3.1** and 2027-01
      **4 / 62 / 4.7**. From Jan 1 both the promised complete chart and
      the title year are past. Add the complete January 2027 H/L chart
      from Port Townsend 9444900 facts (keep Sep–Oct and December tables
      as labeled history), roll the title/description year scope honestly
      (maintenance, not a retitle experiment — still record the baseline
      above for §5), re-verify the zero-daylight and first-Good-2027
      claims over the complete committed range, re-fetch Fort Worden /
      county / Discover Pass sources at write time, and update the Glass
      Beach companion description where it names the chart's end date.

- [x] **Cabrillo — DONE 2027-01-02** (`3a180d7`): complete January 2027
      high/low chart (31 days) and Jan 1–Feb 28 in-hours minus-low
      selection (13 + 16 lows, deepest Jan 21 −1.97 ft 2:51 PM) from the
      same-day fact sheet, intersected with NPS hours re-fetched at write
      time (9 AM–5 PM, tidepools 4:30 PM, no Jan/Feb closure days). Lead,
      description and FAQs rolled to 2027; 2026 tables kept as labeled
      history; rules/fees/species re-verified Jan 2. Title year NOT
      rolled — separate §5 decision with the baseline below. Original
      brief follows.

      **Cabrillo — answer the tide-chart intent and roll to 2027.**
      Target existing `cabrillo-tide-pools-2026` (title "…in 2026…",
      updated Nov 21). Queries: `cabrillo tide pools tide chart`
      **0 / 45 / 8.1** (flywheel); `cabrillo tide pools san diego`
      **2 / 4 / 11.5**. The guide's gate-hours framing is its strength;
      the chart intent asks for dated rows it does not currently lead
      with. Add a complete current-plus-January-2027 in-hours low-tide
      chart from San Diego 9410170 facts intersected with Cabrillo NM
      hours re-fetched at write time (last verified Dec 27: 9 AM–5 PM,
      tidepools 4:30 PM), roll the lead/FAQ year framing, keep passed
      2026 selections as labeled history, and keep the existing SD
      king-tides guide link as the high-water destination. Posted hours
      and tide predictions do not establish access; preserve the
      station-versus-shore distinction and no-take rules.

- [x] **La Jolla / Scripps — DONE 2026-12-31** (`4141bd5`): complete
      January 2027 chart added from same-day facts (60 lows/60 highs,
      17 minus lows in runs Jan 3–11 and Jan 18–25, deepest −1.894 ft
      Thu Jan 21 2:48 PM), next-60-day ranked top-8 (Jan 22/23 at 88),
      lead/description/FAQ rolled to 2027, Nov 18 table and chart kept
      as labeled history, species list refreshed from Dec 31 facts.
      Title deliberately not rolled — that is a separate §5-baselined
      decision (baseline in this refill's brief); consider it only with
      the recorded 6 / 448 / 7.1 baseline. californiabeaches.com links
      now 403 to automated fetches (bot gate, claims unchanged) — recheck
      on the next refresh pass. Original brief follows.

      **La Jolla / Scripps — extend the chart past its Dec 31 cliff.**
      Target existing `la-jolla-tide-pools-best-dates-2026` (title "The
      Best Dates of 2026, Ranked", updated Nov 18; chart covers Nov 18–
      Dec 31; Scripps Pier naming already present). Queries:
      `scripps pier tide chart` **0 / 22 / 11.0** (flywheel); page
      baseline **6 clicks / 448 impressions / position 7.1** (28d).
      Month pages: 2026-12 **15 / 1,215 / 4.2**, 2027-01
      **4 / 196 / 5.3**. The ranked-2026 lead and the Dec 22–25 framing
      expire Jan 1 and the chart promise goes stale. Recompute the
      remaining selection and a January 2027 chart from La Jolla 9410230
      facts, label the 2026 ranked tables as history with their computed
      dates, roll lead/description/FAQ year framing honestly, and
      re-fetch the existing access/parks sources at write time. Keep
      daylight-overlap, daylight-at-the-low and access claims distinct.

Caps and rules as always: one article per day, ≤5/week, recompute from
same-day facts at implementation, preserve slugs and original dates, set
`updated:` only for real edits, complete-range checks before any
"first/only/deepest/last" claim, and the normal build + number/link gates.
<!-- operator-2026-12-28-refill:end -->

<!-- heartbeat-2026-12-09-refill:start -->
**Dec 9 heartbeat refill — five ready assignments.** Morning sneaker-wave
work left only sea-glass and Sunset Bay, below §2a's three-item floor.
Fresh `flywheel 28` / `queries 28` and companion query-by-page reads cover
**Nov 10–Dec 7 inclusive Pacific dates, Web/final**: 1,888 disclosed query
rows and 122 page rows. The three place clusters below currently appear
mainly against regional/national king-tide pages; they are property demand,
not exposure earned by the destination guides. Each target has a verified
freshness/accuracy gap. Refresh the existing URL and link the regional
high-water answer; no competing city URL or speculative title experiment.
Small query totals do not predict a traffic gain. Thursday Dec 10's
newsletter ritual remains first; Newport is the first editorial task after it.

- [x] **Newport / Yaquina Head — DONE 2026-12-24.** Refreshed
      `yaquina-head-otter-rock-tide-pools-2026` against the Dec 24 fact
      sheets: 2026 has zero remaining daylight-qualifying windows (the
      deep Dec 24–26 lows, −2.12/−2.02/−1.61 ft, all arrive after dark),
      so the lead/FAQ now point at the Jan 19–22 and Feb 17–20, 2027 runs
      (new eight-row next-60d table with low-vs-daylight calls; Feb 19
      −1.25 ft, score 68, is the strongest). October selection table kept
      as history with its computed date. BLM hours re-fetched at write
      time and CHANGED since October: now "8:00 am to Sunset – 7
      days/week" (fixed 6/7 PM closings gone), Christmas closure noted.
      Parks page re-fetched: restroom advisory gone, parking advisory
      retained; "sunset is the only constraint at Otter Rock" claim
      removed per this item. Species section recomputed (leopard dorid
      103 now leads). King-tide section: Dec 23 past tense, Jan 22
      high/low double feature (10.39 ft 11:34 AM + −1.89 ft 6:24 PM),
      Dec 24 season-max high 10.58 ft. Original item follows.

      **Newport / Yaquina Head — correct remaining-date and access claims.**
      Target existing `yaquina-head-otter-rock-tide-pools-2026`.
      Queries: `king tides newport oregon 2026` **0 clicks / 18 impressions /
      position 7.83**; `newport king tides 2026` **0 / 7 / 5.57**;
      `newport oregon king tides 2026` **0 / 5 / 8.80**. Selected subtotal
      **0 / 30 / weighted position 7.47**. Query-by-page: OR king-tides
      guide **0 / 25 / 6.84**, national **0 / 5 / 10.60**. Separate target
      guide baseline **1 / 67 / 8.03**. Its October/November calendar
      pointers are passed, and the closing calls Dec 21 the only remaining
      afternoon with low water in daylight. Complete Dec 9–31 data also
      has Dec 20 (+0.226 ft, 3:24 PM); distinguish positive lows, minus lows,
      a selected deepest-eight table and the full remaining period.
      Recompute the lead/FAQ and current selection from NOAA 9435380 facts;
      preserve valid October/November rows as history. Remove the unsupported
      claim that sunset is Otter Rock's only constraint and the tide-derived
      return/arrival instructions. Re-fetch BLM and Oregon Parks hours,
      holiday/closure notices and access sources; use direct official quotes
      for any safety guidance. Posted hours, daylight and water-level
      predictions do not establish access or time for a visit. Link current
      December/January calendars and the Newport high-water section in
      `king-tides-oregon-2027`; retain station-versus-shoreline limits.

- [ ] **Pacific Grove / Monterey — retire the passed November run.**
      Target existing `pacific-grove-tide-pools-2026`. Queries:
      `king tides monterey 2026` **1 / 50 / 7.16**;
      `monterey king tides 2026` **0 / 5 / 6.80**;
      `king tides monterey 2026 schedule` **0 / 3 / 6.00**;
      `king tides monterey` **0 / 5 / 1.20**. Selected subtotal
      **1 / 63 / weighted position 6.60**. Query-by-page: CA king-tides
      guide **1 / 52 / 6.96**, national **0 / 7 / 7.14**, November/December
      station calendars **0 / 3 / 1.00** and **0 / 1 / 1.00**. Separate
      destination-guide baseline **0 / 24 / 8.33**. Description/lead still
      present Nov 22–27 as the current run and call Dec 6 the near-term
      best. Archive that framing and recompute the remaining December
      selection from NOAA 9413450, including explicit daylight at each low.
      Dec 9 readiness: 11 windows overlap daylight ≥30 minutes, ten with
      minus lows; five lows themselves occur in daylight. These are period
      counts, not shore-access findings. Keep useful historical tables and
      their dates. Replace the November current-calendar pointer, retain the
      existing CA king-tides link and make its high-water scope clear beside
      the low-water selection. Re-fetch current State Parks/CDFW sources;
      preserve no-take and reference-station caveats. No new high-water page.

- [ ] **Pillar Point / Half Moon Bay — replace the October planning lead.**
      Target existing `pillar-point-tide-pools-2026`. Queries:
      `king tide half moon bay 2026` **0 / 31 / 8.77**;
      `king tides half moon bay 2026` **0 / 22 / 8.18**. Selected subtotal
      **0 / 53 / weighted position 8.53**. Query-by-page: CA king-tides
      guide **0 / 49 / 8.37**, national **0 / 4 / 10.50**. Separate target
      guide baseline **0 / 2 / 14.50**; no indexing or conversion verdict
      follows from this tiny sample. Its lead still uses Oct 15 remaining
      counts and directs readers to October for nearer dates. Label those
      counts as historical, add a same-day remaining-December selection from
      NOAA 9414131, and point to December/January calendars. Dec 9 readiness:
      11 qualifying windows, ten with minus lows; five lows themselves are
      in daylight. Preserve the August–September history and valid table
      rows. Add a concise Half Moon Bay king-tide pointer to the CA guide's
      Pillar Point high-water comparison, distinguishing reference-station
      predictions from reef conditions. Re-fetch Harbor District, CDFW and
      County Parks sources; preserve Pillar Point/Fitzgerald differences.

All three stations have complete December and January raw dates (31 each)
and 60 highs per month, with current fact-sheet month summaries available;
no station expansion or data-generation change is needed. Recompute from
same-day facts at implementation, preserve titles/slugs/original dates and
calendar gates, set `updated:` only for actual edits, and run the normal
content build plus number/link/rendered checks. Keep the existing regional
pages as the high-water destinations; query-by-page rows do not prove
harmful cannibalization. Owner-held files remain excluded. Evidence:
`/Users/vanessa/Documents/Codex/2026-08-21/re/artifacts/tidewindow-health-2026-12-09/queue-evidence.json`.
<!-- heartbeat-2026-12-09-refill:end -->

<!-- operator-2026-12-05-refill:start -->
**Dec 5 operator refill — three ready assignments.** Evidence: fresh
`flywheel 28` and `queries 28` reads covering **Nov 6–Dec 3 inclusive
Pacific dates, Web/final** (1,744 disclosed API rows). Selected query
subtotals are property-wide, not query-by-page attribution or complete
demand. PostHog 7-day top paths are all king-tide guides (OR 2027: 477
views; national dates: 346; WA 2027: 140), so the two king-tide briefs
ride demonstrated demand. One article per day max still applies.

- [x] **Seattle king tides 2026–2027 — dedicated guide.**
      DONE 2026-12-06 (`48e2c7d`): published `/guides/king-tides-seattle-2026-2027/`
      with complete-month top-five tables for Dec 2026 / Jan 2027 / Feb 2027
      (ranked across all 59 / 60 / 54 predicted highs from committed station
      data), season max verified against all 351 Oct–Mar highs, peak-versus-
      sunrise times, and the night-lows honesty section. Sea Grant's published
      Seattle calendar (fetched at write time) matches our Dec/Jan tables to
      the hundredth of a foot. Cross-links added from the WA 2027 guide and
      the Alki guide; month-page linking would need a template decision
      (getStationGuide only surfaces station-guides) — journaled, not forced.
      Cannibalization baseline = the Dec 5 query-by-page read recorded below
      (WA guide 16/580/5.93, national 4/276/5.71, category 1/20/8.10, Seattle
      Nov calendar 0/1); compare combined cluster and per-page after GSC lag.
      Original brief:
      Intended slug
      `king-tides-seattle-2026-2027` (category king-tides, station
      seattle-wa). Exact queries: `seattle king tides 2026` **15 clicks /
      370 impressions / position 5.8**; `king tides seattle 2026`
      **2 / 223 / 4.9**; `king tide seattle 2026` **2 / 120 / 5.5**;
      `seattle king tide schedule` **2 / 20 / 6.0**. Subtotal **21 / 733**.
      No dedicated city guide. Dec 5 heartbeat query-by-page read for the
      same four queries and Nov 6–Dec 3 window finds the Washington guide
      at **16 clicks / 580 impressions / weighted position 5.93**, national
      dates guide **4 / 276 / 5.71**, king-tides category **1 / 20 / 8.10**,
      and Seattle November calendar **0 / 1 / 1.00**. No Puget Sound guide
      row returned for this selected query set; absent rows do not prove
      zero. The **21 / 733** above is property-query scope, not the WA
      guide's baseline. Multiple URLs can appear for one property impression;
      query-by-page impression totals are not additive to property totals.
      Build from the Seattle (9447130) fact sheets: dated king-tide
      (highest-high) series for Dec 2026–Feb 2027, complete-range checks
      before any "highest/first/last" claim. Verify any viewing-location or
      access claim via web fetch at write time; no flooding/safety advice
      beyond quoted official sources (NWS/WA King Tides Program). Link from
      the WA 2027 guide and the December/January Seattle month pages.
      Watch for cannibalization across the existing WA and national guides:
      refresh the query-by-page baseline at publication, then compare the
      combined cluster as well as each page. Existing visibility does not
      by itself prove either harmful competition or a benefit from a new URL.

- [x] **San Diego king tides 2026–2027 — dedicated guide with verified
      viewing spots.**
      DONE 2026-12-07 (`89d222f`): published `/guides/king-tides-san-diego-2026-2027/`
      with complete-month top-five tables for Dec 2026 / Jan 2027 / Feb 2027
      (ranked across all 60 / 60 / 51 predicted highs at 9410170), season max
      Dec 24 verified against all 342 Oct–Mar highs, per-row peak-vs-sunrise
      checks, and the paired same-day afternoon minus tides (Jan 22–23
      verified as the season's only two Exceptional windows across all 175
      modeled daylight windows). CA King Tides Project dates and Cabrillo
      hours fetched at write time; Sunset Cliffs cut (both candidate
      sandiego.gov URLs 404 — can't verify → don't publish). Cross-links
      from the CA 2027 guide and the Cabrillo guide. Publication baseline
      (GSC Nov 7–Dec 4 Web/final, query×page): CA guide `king tides san
      diego 2026 times` 4/69/5.04, answer-engine query 0/20/8.10, all
      CA-guide cluster rows 5/262; national 0/13; SD month pages 0/5.
      Compare per page and as a combined cluster after GSC lag.
      Original brief:
      Intended slug `king-tides-san-diego-2026-2027`
      (category king-tides, stations san-diego-ca + la-jolla-ca). Exact
      queries: `king tides san diego 2026 times` **4 clicks /
      68 impressions / position 5.0**; `king tides san diego 2026`
      **0 / 27 / 8.0**; `outline the upcoming schedule for king tides in
      san diego and viewing locations` **0 / 20 / 8.1** (answer-engine
      style query — answer-first format pays here). Subtotal **4 / 115**.
      No dedicated San Diego king-tides page exists; the CA 2027 guide is
      statewide. Same-window query-by-page baseline: CA guide **4 clicks /
      114 impressions / weighted position 6.30**; national guide **0 / 2 /
      5.50**. Keep these separate from the **4 / 115** property-query subtotal;
      refresh both baselines when publishing. Both SD stations are in the
      pipeline, so every number comes from fact sheets. "Times" is the intent: lead with the dated highest-high
      table. Viewing locations (e.g. Cabrillo NM, Sunset Cliffs) only if
      verified via web fetch at write time and cited; respect Cabrillo
      hours facts already used by the tide-pool guide; no flood-risk
      advice beyond quoted official sources (CA King Tides Project).

- [x] **Sneaker-wave guide — win the head query it already ranks for.**
      DONE 2026-12-09 (`14c95be`): definition-first bold lead, headings
      retargeted to the cluster ("What does 'sneaker wave' mean?", "What
      causes sneaker waves?", new "Where do sneaker waves happen?"), fifth
      FAQ added; title/description now carry meaning+causes intent. Every
      safety sentence quoted verbatim from the NWS sneaker-wave page,
      re-fetched at write time (page has no seasonal claim — none added).
      Data sections, historical table, 548/164/132 counts unchanged and
      re-verified against the Dec 9 fact sheets; isolated build 123 tests /
      165 URLs. Link part: OR 2027 guide (top path, 350 views/7d) now links
      the sneaker guide with the WA guide's honest framing; WA and national
      guides already linked it, so no edit there. Baselines for the §5
      verdict (~100+ new impressions): Dec 5 cluster read 0 clicks / 981
      impressions, query-by-page weighted pos 11.14; fresh 28d page read at
      publication 5 clicks / 2,008 impressions / pos 9.6.
      Original brief:
      Target existing `what-is-a-sneaker-wave` (updated 2026-10-22).
      Flywheel cluster, all zero clicks: `sneaker wave` **737 impressions /
      position 11.1**; `what is a sneaker wave` **84 / 11.0**;
      `sneaker waves` **68 / 13.4**; `sneaker waves meaning` **32 / 8.7**;
      `sneaker wave meaning` **24 / 9.6**; `what are sneaker waves`
      **19 / 11.3**; `what causes sneaker waves` **17 / 13.2**. Subtotal
      **0 clicks / 981 impressions** at average positions **8.7–13.4**;
      this does not establish a fixed results page. Dec 5 query-by-page read
      attributes all returned rows in this selected cluster to the existing
      guide (weighted position **11.14**). Bounded scope:
      (1) add contextual internal links from OR 2027, national king-tide
      dates and WA 2027 — the top three PostHog guide paths. Separate GSC
      page totals for Nov 6–Dec 3 are **55 / 164 / 171 clicks**, respectively;
      they are not the top three site URLs by Google clicks. Use links only
      where a winter-swell/king-tide context sentence
      honestly supports them; (2) strengthen the page itself for the head
      query and the "meaning"/"causes" subqueries (definition-first
      structure, FAQ coverage). HARD LIMIT: safety content stays strictly
      quoted from official sources (NWS sneaker-wave page, state parks,
      NPS) per playbook §3 — no invented guidance, no setback numbers of
      our own, keep every predictions-are-not-forecasts disclaimer. Not a
      conversion experiment; judge on GSC position/clicks after ~100+ new
      impressions per §5.
<!-- operator-2026-12-05-refill:end -->

<!-- heartbeat-2026-11-29-refill:start -->
**Nov 29 heartbeat refill — five ready assignments.** Glass Beach is now
published through December; sea-glass and Sunset Bay remain independent.
Required `flywheel 28` and `queries 28` reads and companion reports cover
**Oct 31–Nov 27 inclusive Pacific dates, Web/final**: 1,511 disclosed query
rows and 114 page rows. Selected query subtotals below are property-wide,
not query-by-page attribution or complete demand. These briefs address
missing current chart coverage or passed-date framing on existing pages;
they do not justify new competing URLs or title/conversion experiments.

- [x] **Fitzgerald — retire the passed November lead and remaining counts.**
      DONE 2026-11-30 (`b991ab3`): lead, FAQs and the score-60 selection
      now count from Nov 30 — 14 daylight minus tides remain, all in
      December (5th–11th and 20th–26th); November's six score-60 rows
      kept as a dated history table; all 61 Nov–Dec chart rows verified
      byte-identical against the same-day fact sheet; county hours and
      reserve pages re-fetched (unchanged); species tally refreshed.
      Dec 5–7 in-hours lows now stated alongside Dec 20–23. Build and
      verify-output green. See the 2026-11-30 journal.
      Original brief:
      Target `fitzgerald-marine-reserve-tide-pooling-2026`. Exact queries:
      `fitzgerald marine reserve tide chart` **25 clicks / 398 impressions /
      position 4.58**; `tide chart fitzgerald marine reserve` **6 / 55 / 4.64**;
      `jv fitzgerald marine reserve tide chart` **5 / 50 / 4.66**;
      `fitzgerald marine reserve tide schedule` **3 / 12 / 4.75**.
      Subtotal **39 / 515 / weighted position 4.60**; separate guide
      baseline **91 / 1,595 / 5.01**. The chart already covers Nov–Dec;
      do not rebuild or duplicate it unnecessarily. The Nov 8 lead still
      calls Nov 22–27 "nearer term", FAQ 5/body still count 25 windows
      remaining from Nov 8, and the Good-band selection includes passed
      November dates. Refresh the lead, FAQs and dated remaining selection
      from the complete current range, retaining November rows as history.
      Readiness Nov 29: Pillar Point 9414131 has 33 current-range dates /
      128 raw extrema through Dec 31. Recheck all new counts and the
      deepest in-hours claim over the full relevant range; keep daylight
      at the low distinct from daylight overlap. Re-fetch county hours
      and conditions; preserve the station-versus-reef/access distinction.

- [x] **Seattle / Alki — add the current full high-and-low chart.**
      DONE 2026-12-02 (`5c8ee70`): new "Seattle tide chart: December 2026"
      section with all 58 lows / 57 highs for Dec 2–31 from same-day
      facts, night and positive lows included; links to the 2026-12 and
      2027-01 calendar pages and the WA king-tide comparison. All 30
      rows byte-verified against the fact sheet and the rendered HTML.
      Feb 15 / Mar 12–14 / Apr 10–11 first-return claims re-verified
      against current committed windows (all match); Nov/Dec
      zero-daylight result preserved after checking every current
      window. Existing five sources re-fetched, all 200. Build and
      verify-output green. See the 2026-12-02 journal.
      Original brief:
      Target `seattle-alki-constellation-park-tide-pools-2026`. Exact queries:
      `seattle tide chart 2026` **0 / 46 / 8.46**;
      `seattle tide chart` **0 / 9 / 3.67**;
      `tide chart seattle` **0 / 7 / 2.86**;
      `seattle low tides 2026` **1 / 20 / 19.50**.
      Subtotal **1 / 82 / weighted position 10.15**; separate guide
      baseline **15 / 485 / 6.24**. Its Nov 7 seasonal update explains the
      passed September run and 2027 daylight return, but the local guide
      has no complete current H/L chart. Add a bounded current-date–Dec 31
      chart from Seattle 9447130 facts (Nov 29 readiness: 33 dates /
      127 extrema), including nighttime and positive lows, plus current
      calendar links and the WA high-water comparison. Preserve the
      November/December no-daylight result only after checking all current
      windows, and verify the February/March first-return distinctions
      over the full range. This complements the Nov 16 regional Puget
      Sound chart, not another regional rewrite. Re-fetch Seattle Parks
      and Seattle Aquarium sources; station data does not establish shore
      access, naturalist availability or a safe arrival/return time.

- [x] **Fort Worden / Port Townsend — replace the October-only chart lead.**
      DONE 2026-12-04 (`495e393`): lead/description/FAQ 1 now count from
      Dec 4; complete Dec 4–31 chart added (28 dates, 54 lows / 54 highs,
      all rows byte-verified against the same-day fact sheet); Sep 20–
      Oct 31 table kept as a labeled archive. Zero-daylight result and the
      Feb 15, 2027 first-Good window re-verified over the complete
      committed predictions. Discover Pass claim re-sourced to
      discoverpass.wa.gov after the park page dropped the requirement
      wording; county/NPS sources re-fetched; species refreshed. Glass
      Beach companion description updated to Dec 31 and its stale
      latest-complete-month claim rescoped with a Jan 2027 calendar link.
      Build + verify-output green. See the 2026-12-04 journal.
      Original brief:
      Target `port-townsend-fort-worden-tide-pools-2026`. Exact queries:
      `port townsend low tide` **0 / 5 / 10.20**;
      `port townsend tide chart` **0 / 2 / 25.00**;
      `port townsend tide schedule` **0 / 3 / 46.67**;
      `port townsend tide tables` **0 / 4 / 37.25**.
      Subtotal **0 / 14 / weighted position 27.86**. No guide page row
      returned in this 28-day page report; this is not proof of zero
      traffic or of non-indexing. Small disclosed demand plus an entirely
      passed current-chart promise supports maintenance, not a forecast.
      The description/lead still promise a complete chart only through
      Oct 31. Add current-date–Dec 31 H/L rows from Port Townsend 9444900
      (Nov 29 readiness: 33 dates / 127 extrema), preserve September–October
      rows as history, and recompute the remaining daylight/2027 first-Good
      distinctions over the complete data. Re-fetch Fort Worden and county
      hours/pass/access sources. Update the Glass Beach companion link's
      "through October 31" description when the target is extended. In
      that companion paragraph, also scope the "December is the latest
      complete month" claim to the current-and-next-month fact table:
      the committed station file already has 116 January 2027 extrema
      across all 31 days (58 highs/58 lows). Data availability does not
      authorize January month-page publication before its indexing gate.

At implementation, use same-day facts and official sources, preserve
titles/slugs/original dates and held files, update `updated:` honestly,
and pass the normal content build plus full numeric/link/rendered checks.
Nov 30's weekly inspection and tool-indexing checkpoint comes first;
Fitzgerald is the strongest editorial candidate afterward. Evidence:
`/Users/vanessa/Documents/Codex/2026-08-21/re/artifacts/tidewindow-health-2026-11-29/queue-evidence.json`
and `horizon-scope-evidence.json` in the same directory.
<!-- heartbeat-2026-11-29-refill:end -->

<!-- heartbeat-2026-11-22-refill:start -->
**Nov 22 heartbeat refill — five assignments writable this week.** Pacific
Grove is published; only sea-glass and Sunset Bay remained ready. Required
`flywheel 28` and `queries 28` reads cover **Oct 24–Nov 20 inclusive Pacific
dates, Web/final**, with 1,022 disclosed query rows and 113 companion page
rows. Selected query subtotals below are property-wide, not query-by-page
attribution or complete demand. These are bounded additions/refreshes to
existing pages; preserve titles, URLs, original publication dates, gates and
useful historical rows. Use same-day facts, re-fetch official sources at
write time, set `updated:` honestly, and pass the normal content build plus
complete number/link/rendered checks. No title or conversion experiment.
Owner-held files remain excluded. Nov 23 weekly indexing inspection still
comes before the next routine editorial assignment.

- [x] **Washington king tides — complete the January comparison.**
      DONE 2026-11-24: added all three January monthly peaks, independently
      verified across 178 raw high predictions covering 31 days per station.
      La Push Jan 22, Port Townsend Jan 24, Seattle Jan 25; monthly and
      October–March seasonal scope remain explicit. November lead/feature,
      title, URL and original date preserved. Sea Grant calendar and Cape
      Disappointment North Jetty notice rechecked today. Normal build and
      release checks recorded in the Nov 24 heartbeat journal.
      Original brief:
      Target existing `king-tides-washington-2027`. Exact queries:
      `king tides washington 2027` 2 clicks / 34 impressions / position 3.97;
      `king tides washington 2026` 11 / 2,533 / 7.37;
      `king tides 2026 washington state` 2 / 104 / 8.31;
      `king tides washington coast 2026` 1 / 110 / 7.92.
      Selected subtotal **16 clicks / 2,781 impressions / weighted position
      7.38**; only the first row is explicitly 2027 demand. Separate guide
      baseline: **129 / 8,864 / 6.22**. The guide provides November maxima
      and seasonal top-five highs, but not all three January monthly peaks;
      Port Townsend's January maximum is absent from its seasonal top five.
      Add a three-station January table from the existing `jan_2027` blocks
      for Seattle 9447130, Port Townsend 9444900 and La Push 9442396.
      Readiness Nov 22: complete January highs counts 60/58/60, all 31 days.
      Recompute maxima against the full raw month, preserve monthly versus
      seasonal scope, and link the national comparison. Re-fetch Washington
      Sea Grant's calendar; keep its location-specific program rows separate
      from independently computed NOAA station values. Preserve the Long
      Beach/Cape Disappointment coverage caveat and recheck its park notice.
      Keep November prominent through the current event. This brief does
      not complete the separate WA feature rollover due before Nov 30, or
      authorize January month pages before the December indexing gate.

- [x] **Acadia — retire the passed October 25 lead and add December chart.**
      DONE 2026-11-23 (`dded202`): lead/description/FAQ 1/FAQ 2/FAQ 5 now
      point at the best remaining 2026 window, Dec 23 (−1.38 ft, 3:48 PM,
      117 min, 58 Fair — verified over the complete remaining range via
      monthly aggregates, not a top-N list), plus the Nov 23–25 daylight
      minus-tide run. New Nov 23–Dec 31 chart (39 dates / 151 extrema from
      the same-day fact sheet) with every December daily high/low; the
      passed Oct 17–Nov 22 rows kept as a dated history table (Nov 23–30
      overlap rows verified identical before trimming from the old table).
      Month table recomputed, unchanged; Dec 23 vs Dec 24 vs Dec 25
      daylight arithmetic shown from window bounds; species snapshot
      refreshed to Nov 23; November and December Bar Harbor calendars
      linked. All four NPS sources re-fetched 200, every quoted claim
      still supported. Build + verify-output green; rendered rows and all
      internal links checked. See the 2026-11-23 journal.
      Original brief:
      Target existing `acadia-tide-pools-bar-island-ship-harbor`.
      Exact queries: `acadia national park tide chart` 0 / 2 / 6.50;
      `acadia tide schedule` 0 / 2 / 22.50; `acadia tide times` 0 / 1 / 27.00;
      `bar island trail tide chart` 0 / 3 / 8.33;
      `tide chart acadia national park` 0 / 1 / 10.00.
      Selected subtotal **0 clicks / 9 impressions / weighted position
      13.33**; separate guide baseline **1 / 253 / 7.39**. Small disclosed
      demand: factual freshness, not a projected traffic gain, is the reason.
      The Oct 17 lead still calls Oct 25 the best remaining 2026 window;
      description/FAQ/chart stop Nov 30 and say December daily facts are
      unavailable. They are now available: Nov 22–Dec 31 has 40 dates and
      155 extrema for Bar Harbor 8413320. Recompute the best remaining
      window over the full relevant range at implementation, roll current
      framing/FAQ/monthly comparisons, and add all remaining November and
      December highs/lows. Preserve dated historical rows as history; update
      links to the November/December station calendars. Re-fetch the four
      NPS destination/tidepooling sources. Keep Bar Harbor reference-station
      predictions distinct from each shoreline's timing and NPS crossing
      guidance; no tide-derived permission for the Bar Island route.

- [x] **Glass Beach — extend the current chart through December.**
      DONE 2026-11-29 (`a49a47e`): chart rolled to Nov 29–Dec 31 (33 dates /
      127 extrema from the same-day fact sheet); 19 minus tides all between
      7:04 PM and 1:39 AM, deepest −3.53 ft Dec 24 10:01 PM; zero
      daylight-overlap windows across all 24 remaining below-+1-ft
      intervals, re-verified over the complete committed window range, as
      was the Jan 16, 2027 first-qualifying claim (+0.62 ft, 4:49 PM,
      56 min, 22 Skip) and the five 2027 selection rows. Oct 21–Nov 28
      rows archived as a dated history table (Nov 29–30 overlap rows
      verified identical before trimming). Calendar links rolled to
      Nov/Dec; +9.96 ft Dec 26 range high added with a WA king-tides
      guide link. All four sources re-fetched 200; both quoted claims
      confirmed on-page. Build + verify-output + 123 tests green.
      Original brief:
      Target existing `glass-beach-port-townsend-low-tide-2026`.
      Exact queries: `glass beach port townsend tide chart` 1 / 14 / 5.86;
      `north beach port townsend tide chart` 0 / 6 / 10.50;
      `north beach port townsend tides` 0 / 1 / 10.00.
      Selected subtotal **1 click / 21 impressions / weighted position
      7.38**; separate guide baseline **6 / 98 / 6.48**. Its current chart
      still spans Oct 21–Nov 30, with October/November links and range-bound
      counts. Use Port Townsend 9444900 daily facts for a dated remaining-
      November/December chart (Nov 22 readiness: 40 dates / 154 extrema),
      including nighttime highs/lows and positive lows. Recompute chart
      extrema, minus-low counts, clock ranges and all daylight statements
      over the complete new range; verify the January 16 first qualifying
      window from the complete prediction range, not a top-five selection.
      Preserve useful October rows as history and link current calendars.
      Re-fetch the article's official North Beach/route sources; no station
      threshold or score establishes walking time, turnaround or access.
      The Nov 16 Puget Sound chart is already published: this refresh is
      specifically the Glass Beach guide, not another Puget Sound rebuild.

The two existing sea-glass and Sunset Bay briefs remain independent and
ready. California already has December/January monthly peaks; national and
Oregon January tables, Cabrillo and La Jolla charts, and Pacific Grove's
current lead are published. Do not recreate those assignments.
Evidence: `/Users/vanessa/Documents/Codex/2026-08-21/re/artifacts/tidewindow-health-2026-11-22/queue-evidence.json`.
<!-- heartbeat-2026-11-22-refill:end -->

<!-- heartbeat-2026-11-18-refill:start -->
**Nov 18 heartbeat refill — five assignments writable this week.** The
morning operator completed La Jolla (`7bc8ecf`); only sea-glass and Sunset
Bay remained independent and ready. Per §2a, added the three bounded briefs
below. Required `flywheel 28` and `queries 28` reads cover Oct 20–Nov 16
inclusive Pacific dates, Web/final: 870 disclosed query rows and 107 page
rows in the companion report. Selected query clusters are property-wide,
not page attribution or complete demand. Preserve URLs, titles, original
publication dates and gates; keep historical rows labeled; use same-day
facts, current official sources, honest `updated:` and the normal content
build with full number/link/rendered checks. No title experiment or expected
traffic uplift is established. Owner-held drafts are excluded.

- [x] **Oregon king tides — add the missing January high-water times.**
      DONE 2026-11-20: added the four-station January 2027 monthly-high
      table (all peaks Fri Jan 22; 60 highs / 31 days per station,
      recomputed independently from public/data-json and matched to
      jan_2027 fact blocks and the national guide's January table).
      Official Jan 20–24 dates re-verified on oregonkingtides.net at
      write time; photo dates kept distinct from station maxima; November
      feature and all existing tables preserved. See 2026-11-20 journal.
      Target existing `king-tides-oregon-2027`. Six exact queries:
      `king tides oregon 2027` 1 click / 67 impressions / position 10.07;
      `oregon king tides 2027` 0 / 45 / 10.09;
      `king tides 2027 oregon coast` 0 / 34 / 9.50;
      `oregon coast king tides 2027` 1 / 22 / 10.14;
      `king tides oregon coast 2027` 0 / 13 / 9.08;
      `king tides 2027 oregon` 0 / 9 / 10.11.
      Selected total: **2 clicks / 190 impressions / weighted position
      9.92**. Separate guide baseline: 49 clicks / 3,300 impressions /
      position 7.49. The regional guide names January's official photo
      dates, but its high-water tables show November and the December
      seasonal peak; January's low-water selections answer another question.
      Add one four-station January monthly-high table using `jan_2027` in
      the current fact sheets: Garibaldi, Newport, Charleston and Port Orford.
      Readiness checked Nov 18: all four have 31 days / 60 raw highs in
      January, so no new facts-generator work is required. Recompute the
      monthly maxima from the complete raw range at implementation, not the
      seasonal top five, and distinguish official photo dates from the
      station-specific predicted maxima. Re-fetch the Oregon King Tides
      Project source. Keep November's imminent event prominent; preserve
      existing tables and the Nov 14 state-hub feature. Link the national
      January table instead of duplicating its all-station scope. This is
      independent of the after-Nov-27 Oregon feature rollover: do not mark
      that later action complete or remove the current feature. No January
      month-page expansion; the December indexing gate still applies.

- [x] **Cabrillo — answer complete tide-chart intent beside the hours table.**
      **Published 2026-11-21 by the heartbeat after configured GitHub access
      recovered. Source `3603a68`; exact-SHA Production deployment
      7967492872 for `fc12c62` succeeded 18:23:49Z. All 41 dates / 158
      extrema verified against raw tides, facts, Markdown and live HTML;
      isolated build and 106 committed tests passed. The morning's 108
      count included two held local tests, excluded from publication.
      All 132 held files preserved. No further auth/login action needed.**
      Target existing `cabrillo-tide-pools-2026`. Exact queries:
      `cabrillo tide pools tide chart` 0 / 28 / 8.71;
      `cabrillo tide chart` 0 / 6 / 9.17;
      `cabrillo national monument tide chart` 0 / 4 / 8.00;
      `tide chart cabrillo national monument` 0 / 6 / 9.00.
      Selected total: **0 clicks / 44 impressions / weighted position
      8.75**. No guide row was returned in the 107-row page report; that
      is not proof of zero exposure or non-indexing. Separate San Diego
      November calendar: 18 clicks / 830 impressions / position 5.16;
      station page: 7 / 649 / 9.19. The Nov 13 guide refresh correctly
      lists selected minus lows against posted hours, but has no complete
      high/low chart. Add a dated remaining-November/December chart for
      NOAA 9410170 from `daily_extremes_current_and_next_month`; 44 days
      Nov 18–Dec 31 are present in today's facts. Include every high and
      low, nights, positive lows and closed holidays; label PST/MLLW and
      explain that a chart is not an access calendar. Retain the separate
      Nov 13 hours/holiday comparison and its provenance, rechecking NPS
      hours/closures at write time. Do not repeat its completed 15-low
      repair or create a Cabrillo Beach/Los Angeles page from the unrelated
      one-impression query. Keep the La Jolla chart and CA high-water guide
      distinct; verify all rendered rows and link current station calendars.

- [x] **Pacific Grove — retire the passed October 25 next-window lead.**
      DONE 2026-11-22 (`1e98426`): lead/description/FAQ 1/FAQ 3 and first
      table now show the Nov 22–27 run from same-day facts (Nov 24 top,
      73, low before sunset; Nov 25–27 lows after sunset); Oct 25–28 rows
      kept as an explicitly dated archive; deep-lows table reframed to
      Nov 22–Dec 31 with the identical verified eight rows; month counts
      12/14 re-verified; species snapshot refreshed to Nov 22; Monterey
      2026-11/2026-12 calendars and CA king-tides guide linked; all four
      official sources re-fetched 200, claims unchanged. Build + 108
      assertions green; Production deployment verified and live page
      checked. See the 2026-11-22 journal.
      Original brief:
      Target existing `pacific-grove-tide-pools-2026`. Exact queries:
      `pacific grove tide chart` 0 / 2 / 2.50;
      `pacific grove tides` 0 / 1 / 27.00;
      `low tide monterey` 1 / 2 / 3.00;
      `what are the best spots and tide times for tidepooling in monterey?`
      0 / 2 / 6.00. Selected total: **1 click / 7 impressions / weighted
      position 7.14**; separate guide baseline 1 / 12 / 6.75. Demand is
      small: factual freshness is the rationale, not a projected SEO win.
      The September 30 description, bold answer, first table, next-Good
      paragraph and FAQ 1 still point to October 25; update all current
      framing from the complete remaining-2026 Monterey 9413450 windows.
      Preserve the Oct 25–28 rows as an explicitly dated archive. Recheck
      the existing Nov–Dec rankings, low-time-versus-sunset statements and
      model offsets, and refresh or clearly date the species snapshot.
      Same-day November/December daily-extremes facts and complete remaining
      windows are available. Link the current Monterey calendars and the
      California king-tides guide; no new H/L chart is required by this
      small-sample brief. Re-fetch official access/rules sources and do not
      imply any tide score or one-hour offset establishes access or safety.
      Preserve title/slug/gates and the September numerical corrections.

Sea-glass and Sunset Bay remain the other two ready briefs. Fitzgerald's
Nov–Dec chart, La Jolla's new chart, the national January table, California's
high-water comparison and the national print/Save as PDF path are already
covered; do not recreate them. The Nov 19 newsletter ritual and its gates
were completed by the morning operator. Oregon January and Cabrillo are now
published; Pacific Grove done 2026-11-22. Only sea-glass and Sunset Bay
remain ready — below the three-item floor, so a §2a refill outranks the
next routine article. **Superseded by the Nov 22 refill above: five ready
assignments now; this paragraph records the pre-refill state.**
Evidence: `/Users/vanessa/Documents/Codex/2026-08-21/re/artifacts/tidewindow-health-2026-11-18/queue-evidence.json`.
<!-- heartbeat-2026-11-18-refill:end -->

<!-- heartbeat-2026-11-15-refill:start -->
**Nov 15 heartbeat refill — five assignments writable this week.** The
morning operator published `what-does-mllw-mean` (`29c552e`); only sea-glass
and Sunset Bay remained. Required `flywheel 28` and `queries 28` reads:
Oct 17–Nov 13 inclusive Pacific dates, Web/final, 810 disclosed query rows;
companion report has 109 page rows. Query clusters below are property-wide,
not query-by-page attribution or complete demand. No title experiment or
performance verdict is implied. All three briefs preserve existing URLs,
titles, original dates, gates and useful historical material; use honest
`updated:` dates, same-day facts, current official sources where relevant,
and rendered/link/number checks. Do not release owner-held drafts.

- [x] **Puget Sound chart — current November–December detail.**
      **Done 2026-11-16 heartbeat, `59a862d`:** added complete Nov 16–Dec 31
      charts (92 rows / 352 extremes), with full fact/raw/rendered
      reconciliation and the current chart first. Preserved historical
      rows, title, URL, date, heading anchors and gates. Full remaining-year
      daylight scan and 2027 milestones rechecked; content build, 93 tests,
      desktop/mobile and navigation checks pass. Production deployment
      `7832655357` succeeded 18:23:04Z; live HTML matches the checked build.
      Fresh Oct 18–Nov 14 baseline: 0/53/7.58 for the three selected query
      rows; guide 5 clicks / 316 impressions / 6.70. Review after 14 complete
      post-release days plus GSC lag (~Dec 3), subject to sample floors.
      **Dec 3 review complete:** page-filtered GSC Web/final Nov 17–30:
      25 clicks / 940 impressions / position 4.80, versus Nov 2–15
      5 / 264 / 6.21. Disclosed target rows: 5 / 175 / weighted position
      6.41 versus 1 / 46 / 6.07 (query mix changed; one target row absent).
      Exposure floor met. Keep the chart; this is observed search use,
      not an isolated causal or conversion win. No variant or further
      scheduled experiment readout. In the next factual Puget refresh,
      update the footer that still calls its November links "current month";
      December links already exist beside both current tables.
      Four writable briefs remain; January high-water detail leads with its
      required monthly-fact generation/regression prerequisite. Original brief:
      Target existing slug
      `puget-sound-low-tide-calendar-2026`. Exact queries:
      `puget sound tide chart 2026` 0 clicks / 39 impressions / position 5.97;
      `seattle tide chart 2026` 0 / 6 / 20.33;
      `tide chart puget sound` 0 / 2 / 5.00. Selected subtotal: 47
      impressions, 0 clicks, weighted position 7.77. Separate guide baseline:
      4 clicks / 291 impressions / position 6.68. The two inline high/low
      charts still say September–October 2026; the Oct 10 maintenance
      retained them as history but added no November–December chart.
      Add current remaining-November and December complete H/L rows for
      Seattle 9447130 and Port Townsend 9444900 from
      `daily_extremes_current_and_next_month`, with an explicit as-of date,
      Pacific clock times, MLLW and station identities. Retain useful
      September history clearly labeled; make the current chart the clear
      entry point. Recheck the winter daylight pause from the full relevant
      window range, without equating no qualifying window with no low tides.
      Preserve the 2027-return distinction between window overlap and a
      low occurring in daylight; update existing current-month station
      links where needed. Do not duplicate the separate Port Townsend
      article, Seattle Nov 7 refresh, or WA king-tides guide. Content-only
      build and complete row reconciliation required.

- [x] **January 2027 high tides — fill the national guide's year/section
      gap, with the missing monthly fact generated first.**
      **Done 2026-11-17, `6fd486f`:** bounded `jan_2027` fact per station
      (complete-month maximum, shared `highestHighOfMonth` helper,
      first-on-tie, no daylight filter, coverage counts), per-station
      regressions plus the dedicated Port Townsend test (58 raw January
      highs; its maximum is absent from the seasonal top five). January
      table added for all 12 stations (peaks Jan 21–25), FAQ/lede extended,
      honest per-table computed dates, verify-output gate now 7 tables.
      Isolated `PIPELINE_REFRESH=1` build green (164 pages, 151 URLs, all
      suites); fresh-fetch facts byte-identical to committed. No January
      month pages or `published-months.json` change — that rollout keeps
      its December indexing gate. Judge the section no earlier than ~Dec 3
      (GSC lag + sample floors).
      **Dec 3 first review closed — target effect unmeasurable at current
      traffic.** Page-filtered GSC Web/final Nov 18–Dec 1: 106 clicks /
      5,774 impressions / position 6.52, versus Nov 3–16 67 / 4,360 / 7.45.
      The intended January query rows disclose only 0 clicks / 22
      impressions (all from `king tides january 2027`), below 100; the
      other target row is absent, not proven zero. At 22 impressions per
      14 days, reaching 100 from zero would take about 64 days if the rate
      held, not a forecast. Keep the useful factual January table, close
      this scheduled section readout without a win/loss verdict or another
      extension. Whole-page exposure does not isolate the January section.
      Dec 3's passed-November wording correction is factual maintenance,
      not a new treatment. Original brief: Target existing
      `king-tides-2026-2027-dates`. Exact queries:
      `king tides january 2027` 1 click / 65 impressions / position 7.22;
      `high tide 2027` 0 / 4 / 9.25. Selected subtotal: 69 impressions,
      1 click, weighted position 7.33. Separate page baseline: 109 clicks /
      7,173 impressions / position 7.10. Title includes 2027, but the
      monthly high-water schedule stops at December 2026; the Oct–Mar
      low-window table answers a different question. Add a scoped January
      high-water table while keeping November's near-term lead useful and
      preserving the Nov 12 lowest-remaining section and Nov 14 state links.
      **Readiness check Nov 15:** complete January raw highs exist for all
      12 stations (718 total). Eleven monthly maxima also occur in the
      seasonal fact-sheet top five; Port Townsend's does not. Therefore
      generate complete monthly high maxima through the normal facts
      generator before writing a 12-station table; add a bounded fact field
      and a regression covering Port Townsend's 58 January highs, first-on-
      tie behavior and no daylight filter. Do not hand-edit fact JSON or
      infer monthly maxima from the seasonal top five. This prerequisite
      is part of this one assignment, not a separate unapproved calendar
      rollout. Code change requires `PIPELINE_REFRESH=1 npm run build` and
      checks that existing 2026 facts remain stable. No new January month
      pages or `published-months.json` change; that expansion retains its
      December indexing gate. Check the print layout after adding the table.

- [x] **La Jolla / Scripps Pier — current high/low chart plus stale
      near-term framing.** **Done 2026-11-18 operator (`7bc8ecf`):** 44-day
      Nov 18–Dec 31 H/L chart from same-day daily-extremes facts; passed
      October pointers replaced with the verified Nov 22–27 run; top-8 and
      monthly tables re-verified unchanged; chart FAQ added; stale species
      snapshot rebuilt from same-day facts; CA king-tides guide linked.
      Isolated content build green (164 pages, 151 URLs, 106 tests);
      all rows recompute-checked. See 2026-11-18 journal. Original brief:
      Target existing `la-jolla-tide-pools-best-dates-2026`. Exact queries:
      `scripps pier la jolla tides` 0 / 14 / 18.93;
      `scripps pier tide chart` 0 / 3 / 8.67;
      `la jolla tide chart` 0 / 4 / 34.25;
      `la jolla low tide` 0 / 3 / 54.33;
      `la jolla tide schedule` 0 / 3 / 44.67. Selected subtotal: 27
      impressions, 0 clicks, weighted position 26.85 (the Scripps pair
      supplies the flywheel signal; most generic terms rank poorly).
      Separate guide baseline: 0 clicks / 37 impressions / position 5.65.
      Modest evidence: factual freshness and matching chart intent are the
      rationale, not a projected traffic win. Current guide has ranked lows
      and a September–December summary, but no complete H/L chart; its
      'Near-term' paragraph still points forward to October 10–29 and its
      October calendar. Add a bounded remaining-November/December H/L
      chart for NOAA 9410230 using current daily-extremes facts and update
      those passed-date pointers. Keep the Sep 28 historical computation
      honest; recheck all remaining top-eight rankings, raw-low versus
      modeled-window counts, and low-time-versus-sunset claims over their
      full stated ranges. Link the now-live California king-tides guide
      for official project dates rather than duplicating its high-peak
      comparison. No access guarantee from the table and no new station
      or city page. Content-only build, all rows and internal links checked.

The existing national guide already has a scoped print view and browser
Save as PDF path (Sep 14 release); do not create that feature again. The
'how long does low tide last' question is already answered in the tide-table
walkthrough. Sea-glass and Sunset Bay are the other two ready assignments.
The Nov 16 weekly indexing check remains the next higher-priority read;
this refill resolves the morning journal's request to refill tomorrow.
<!-- heartbeat-2026-11-15-refill:end -->

<!-- heartbeat-2026-11-13-refill:start -->
**Nov 13 afternoon refill — five ready assignments.** Today's Cabrillo
roll-forward is already published (`164599c`); sea-glass and Sunset Bay
were the only two independent ready briefs. Required `flywheel 28` and
`queries 28` reads fetched 770 query rows, with 109 page rows in the
companion report: Oct 15–Nov 11 inclusive Pacific dates, Web/final.
The evidence below uses exact disclosed query rows, not complete demand,
page totals or verified people. The two proposed new pages have small
samples; these are bounded editorial opportunities, not proven winners.
At implementation, recheck current demand and competing coverage, use
same-day fact sheets and official sources, verify the complete range for
any superlative, and run the normal content build and factual gates.
Preserve owner-held files and the distinct newsletter/experiment gates.

- [x] **First: Oregon king tides — November high-water times for Newport
      and Coos Bay, plus the near-term hub feature (§2b).**
      **Done 2026-11-14 operator:** November section added from all 58
      November highs per station (all four peak Wed Nov 25; Newport 10.27 ft
      11:52 AM; Charleston/Coos Bay and Newport/South Beach identified);
      project dates re-fetched live Nov 14 (unchanged); hub featuredRoundup
      rolled to the Nov 23–27 event, `until: 2026-11-27`; 20 low rows + 4
      seasonal highs re-verified byte-identical against Nov 14 sheets;
      build + verify-output + postbuild suites green. December remains the
      stated season maximum. See 2026-11-14 journal. Original brief:
      Existing target
      `king-tides-oregon-2027`; preserve title/URL. Exact queries:
      `king tides newport oregon 2026` 0 clicks / 59 impressions / position
      7.54; `newport oregon king tides 2026` 0 / 25 / 8.44;
      `king tides coos bay 2026` 0 / 29 / 8.55. Selected-row subtotal:
      113 impressions, 0 clicks, impression-weighted position 8.00.
      Separate page baseline: 43 clicks / 2,925 impressions / position 7.57.
      Existing city sections cover selected low tides; the high-water
      table covers December's seasonal maximum, and the OR hub feature
      already points to December. Add a bounded November high-water
      comparison for the four covered stations, with Newport/South Beach
      and Charleston/Coos Bay clearly identified. Recompute the November
      maxima from all November highs, re-fetch the Oregon King Tides
      Project dates (currently cited as checked Sep 13), and surface the
      verified November event until its actual end, then return to December.
      Retain/recheck the seasonal tables; distinguish official project
      dates, station predictions, daylight overlap and access. This is a
      section gap and seasonal refresh, not an uncovered standalone city
      topic. Do not duplicate the Nov 9 Oregon minus-tide calendar refresh
      or create competing Newport/Coos Bay pages.

- [x] **California king tides — one state guide for the San Diego and
      Monterey queries.** **Done 2026-11-14 heartbeat:** new
      `king-tides-california-2027` guide covers official Nov–Jan project
      dates, 12 monthly station peaks checked against all 710 raw highs,
      and four Nov 25 lower-low/daylight comparisons. CA hub feature runs
      through Jan 23; national-guide cross-link added. Isolated content
      build, 93 tests, 150-URL verification, desktop/mobile layout and
      calendar/Finder navigation pass. Fresh selected-query baseline
      remains 0 clicks / 30 impressions / position 8.87 (Oct 16–Nov 12).
      **Nov 30 first review:** Nov 15–28 (14 complete post-release
      days, GSC final Web) yields 38 clicks / 3,462 impressions / position
      6.39 for this page; its three original target queries contribute
      6 clicks / 140 impressions. Search exposure meets the floor, but
      seasonality and the absence of a control prevent a causal lift
      claim; no conversion verdict. Keep the guide without a new variant.
      At publication, MLLW, sea-glass and Sunset Bay left three ready
      assignments. See Nov 14 heartbeat journal. Original brief:
      Intended new slug `king-tides-california-2027`.
      Exact queries: `king tides san diego 2027` 0 / 12 / 9.17;
      `king tides san diego 2026 times` 0 / 8 / 8.13;
      `king tides monterey 2026` 0 / 10 / 9.10. Selected-row subtotal:
      30 impressions, 0 clicks, weighted position 8.87. No dedicated
      California king-tides guide currently exists; the national guide
      and individual tidepool guides serve broader/different intents.
      Create one concise 2026–27 California comparison, not separate
      thin city pages: San Diego, La Jolla, Monterey and Pillar Point,
      with station IDs and local datums explicit. Verify the current
      California King Tides Project dates from its official source and
      separate them from NOAA high-water times and selected low windows.
      Use current November/December daily extremes and explicitly scoped
      seasonal fact-sheet selections; do not infer an entire month's or
      year's maximum from a top-five selection. Link from the CA hub and
      national guide without repeating their full tables. No new station,
      access promise, flood-depth inference or shared tool change.

- [x] **MLLW meaning — a focused datum explainer.** Done 2026-11-15
      (`29c552e`, `/guides/what-does-mllw-mean/`): local-zero/MSL/MLW
      distinctions and negative-height-is-not-depth via Seattle 9447130
      (NOAA accepted datum ladder, Nov 25 unequal lows, king-season
      daylight contrast), all against Nov 15 fact sheets and write-time
      NOAA fetches; tide-table walkthrough linked, owner-held minus-tide
      explainer untouched. Baseline below; first review ~Dec 1.
      **Dec 1 review (floor met): keep as-is.** Page-filtered GSC,
      Nov 16–29: 9 clicks / 1,542 impressions / position 6.38;
      `mllw meaning` 176 impr at 8.1 (was 24.8), `mllw tide` 108 at
      7.5, `what is mllw tide` 64 at 5.9. The page ranks for its
      datum cluster; no retitle or variant. Review closed.
      Original brief: intended new slug
      `what-does-mllw-mean`. Exact queries: `mllw meaning`
      0 / 20 / 24.80; `mean lower low water` 0 / 4 / 26.25;
      `what is mllw tide` 0 / 2 / 12.00; `mllw tide meaning`
      0 / 1 / 9.00. Selected-row subtotal: 27 impressions, 0 clicks,
      weighted position 23.48; most exposure is outside flywheel positions
      8–20, so this follows the seasonal assignments. No title/slug directly
      answers this datum query today. Keep its scope distinct from
      `how-to-read-a-tide-table` (4 clicks / 395 impressions / position 8.31):
      explain the local reference zero, MLLW versus mean sea level/MLW,
      and why a negative tide height is not water depth or beach access.
      Fetch NOAA's current datum definitions/epoch documentation at write
      time; use one recomputed station example and link to the existing
      table-reading walkthrough instead of copying it. Do not alter or
      publish the owner-held minus-tide explainer through this assignment.
<!-- heartbeat-2026-11-13-refill:end -->

<!-- operator-2026-11-10-refill:start -->
**Nov 10 refill — five ready assignments now.** Required §2a reads run today:
`flywheel 28` and `queries 28` (Oct 12–Nov 8 inclusive Pacific dates,
Web/final; 806 query rows and 110 page rows fetched). The leading king-tide
clusters already have pages holding positions 6–8, so none of these creates
a duplicate page. Disclosed query rows are not complete demand counts.
Sea-glass and Sunset Bay remain open; these three briefs restore five.
Preserve each existing title, URL, original publication date, useful
historical tables and signup gates. At implementation: recompute from
current fact sheets, inspect the complete stated range before any
superlative, re-fetch official sources for access claims at write time,
update `updated:` honestly, run the plain build plus factual/wording
checks. No shared score/vocabulary change and no owner-held
Haystack/minus-tide edits.

- [x] **WA king-tides guide — §2b pre-peak refresh plus sourced Long Beach
      Peninsula / Cape Disappointment coverage.** Target
      `king-tides-washington-2027`. The November king-tide cluster peaks
      ~Nov 25 and enters the 14-day horizon Nov 11, making this the
      scheduled §2b action. Page baseline Oct 12–Nov 8: **82 clicks /
      4,900 impressions / position 6.3**. Disclosed queries with no
      Long Beach text anywhere on the site: `king tides long beach wa 2026`
      0 / 62 / 8.2; `king tides cape disappointment 2026` 3 / 53 / 6.6;
      `king tides washington 2026` 7 / 1,496 / 7.5. The guide currently
      has no Long Beach Peninsula or Cape Disappointment mention. Add a
      bounded, sourced section (Washington State Parks / official pages
      fetched at write time) and roll the November framing to the Nov 25
      cluster from current fact sheets. Covered stations remain La Push,
      Port Townsend, Seattle; do not imply a Long Beach station exists —
      state plainly which NOAA stations the numbers come from. No retitle.
      **Completed Nov 11 heartbeat:** November 25 La Push and November 27
      Seattle/Port Townsend peaks recomputed from all 169 November highs;
      lead, FAQ and WA hub feature updated. Added bounded Long Beach/Cape
      Disappointment coverage with Washington Sea Grant's newly published
      calendar and the park's January 1 North Jetty closure notice. Existing
      three seasonal tables retained/rechecked; title, station coverage and
      signup gates unchanged. Isolated build, 91 tests and rendered checks
      pass. Four ready assignments remain; see journal for the audit.
- [x] **Cabrillo guide — retire the passed Oct 25 lead and recompute the
      in-hours schedule.**
      **Done 2026-11-13 operator (`164599c`):** lead/description/FAQ rolled
      to the complete Nov 13–Dec 31 in-hours selection (15 minus lows,
      first Nov 22, deepest Dec 24 −1.88 ft; all 21 prior rows byte-matched
      current data, six passed rows kept as dated history). Remaining-range
      counts recomputed (39 windows / 25 daylight / 22 minus). NPS hours
      page re-fetched (unchanged); Dec 22–24 intervals and Jan 2027
      examples re-verified; species note rolled to Nov 13 sheet; month
      link Oct → Nov. Plain build + verify-output + all postbuild suites
      green. No retitle. See 2026-11-13 journal.
      Original brief: Target `cabrillo-tide-pools-2026`. Page intent
      still ranks without clicking: `cabrillo tide pools tide chart`
      0 / 21 / 9.2; `low tide cabrillo national monument` 0 / 9 / 9.9
      (Nov 9 journal also flagged the stale Oct 25 lead). The answer box
      says "As of October 14 ... The first is October 25", now passed.
      Recompute remaining in-hours minus lows from the current fact
      sheets over the complete remaining range, keep October rows as
      dated history, re-fetch the NPS hours page at write time (holiday
      closures included), and keep the existing separation of time-of-low
      matches from confirmed access or usable shore time. No retitle.
- [x] **National king-tides dates guide — serve the "lowest tides of the
      year" intent during the §2b November refresh.**
      **Completed Nov 12 operator:** added the bounded "lowest tides of the
      rest of 2026" section comparing every predicted low Nov 12–Dec 31 per
      station from same-day fact sheets (Nov 25 deepest remaining November
      low at all 12 stations; Dec 24 the period's deepest at 11, Bar Harbor
      Dec 25), explicitly scoped as a remaining-season selection, not a
      full-year ranking. Lead rolled to the Nov 25–27 cluster, October
      table marked passed history, one matching FAQ, honest updated date.
      verify-output national-schedule gate extended to the six-table shape.
      Isolated build + all postbuild suites green; see 2026-11-12 journal.
      Original brief follows. Target
      `king-tides-2026-2027-dates`. Page baseline: **99 clicks / 6,156
      impressions / position 6.9**. Disclosed queries with no matching
      section on the site: `when are the lowest tides of the year`
      0 / 12 / 10.1; `lowest tides of the year 2026` 0 / 11 / 8.0;
      `king tides november 2026` 0 / 47 / 8.5. King-tide events pair the
      year's highest highs with its lowest lows; add one bounded section
      giving the deepest predicted lows per covered station for the
      remaining season, explicitly scoped to the stations tracked and the
      stated date range, computed only from fact sheets. Roll the
      November cluster framing forward for the Nov 25 peak at the same
      time. No new page, no retitle, no annual-total claims beyond the
      covered period.
<!-- operator-2026-11-10-refill:end -->

<!-- heartbeat-2026-11-06-refill:start -->
**Nov 6 afternoon refill — five ready assignments now.** The morning winter
preview is already published; its §2a follow-up is completed here, so do not
repeat the refill tomorrow. Sea-glass and Sunset Bay remain open; add these
three bounded maintenance briefs. The required flywheel and query reads
(Oct 8–Nov 4, Web/final) still lead to already-covered king-tide/place
intents. Do not create three duplicate pages to satisfy a numerical quota.
The exact-page baselines below use Oct 7–Nov 3 inclusive Pacific dates,
Web/final, all countries/devices; 106 page rows fetched. Disclosed queries
are separate from page totals and are not complete demand counts.

Preserve each existing title, URL, original publication date, useful
historical tables and signup gates. These are factual-maintenance briefs,
not new title or conversion experiments. At implementation, recompute from
current fact sheets, inspect the complete range before superlatives,
re-fetch official sources for access claims, update `updated:` honestly,
and run the plain build plus relevant factual/wording checks. No shared
score/vocabulary change and no owner-held Haystack/minus-tide edits.

- [x] **Seattle / Constellation — distinguish daylight overlap from the
      February low itself.**
      **Done 2026-11-07 (`ab91365`):** lead/description/FAQ/ladder now
      separate the Feb 15 qualifying window (low 19.4 min after sunset,
      78 daylight minutes earlier) from the first minus tide bottoming
      in daylight (Mar 12, 2027, −0.11 ft at 1:31 PM, added). Full-range
      ladder audit: Mar 13–14 Good, Apr 10–11 first 2027 Exceptional,
      May 7–9 deepest Jan–May all verified; October retired to past
      tense (two non-minus daylight windows); year-best 100 qualified
      (Jul 11 tied). Unsourced arrival/footing/route-return instructions
      removed; Arrive-by column → Sunset; sources re-fetched (all 200).
      Title, URL, dates, tables, gates preserved. See journal. Target
      `seattle-alki-constellation-park-tide-pools-2026`. Page baseline:
      **19 clicks / 463 impressions / position 6.45**. Exact-page queries:
      `constellation park tide pools` 1 / 27 / 4.78;
      `constellation park seattle` 1 / 14 / 9.29;
      `alki beach tide pools` 2 / 10 / 4.80 (clicks / impressions / position;
      21 disclosed query rows fetched). The description, lead, FAQ and
      return ladder call Feb 15, 2027 a daylight low or "right at dusk."
      Nov 6 data shows **5:52 PM low / 5:32 PM sunset**, approximately
      19.4 minutes after sunset, with 78 daylight minutes earlier in the
      4:15–7:30 PM modeled window. State that distinction consistently;
      verify the first qualifying window separately from the first low
      occurring in daylight. Audit the March/April return ladder and the
      claimed 2026 season closure against the full relevant range, not a
      top-five list. Retire October-as-upcoming wording; retain verified
      September/July history. Remove unsourced arrival/footing instructions
      and recheck Seattle Aquarium/parks access statements without deriving
      route access from score or depth. No retitle or reopening of the old
      September package verdict. Repair remains queued, not public.
- [x] **Fitzgerald — replace the passed October lead and extend the chart
      through December.** **Done Nov 8 (`4fa4cdd`):** lead now Dec 23
      in-hours low + Nov 22–27 run; full Nov 1–Dec 31 H/L chart rendered
      from the 2026-11-08 `daily_extremes_current_and_next_month`; stale
      "December unavailable" claim removed; late-October run kept as dated
      history; remaining counts recomputed from Nov 8 (25: 11 Nov + 14 Dec);
      passed rows dropped from the score-60 table; species tallies
      refreshed; county hours re-fetched (unchanged). Top-8/monthly/window
      rows verified unchanged. Build + verify-output green, 149 URLs.
      Target `fitzgerald-marine-reserve-tide-pooling-2026`.
      Page baseline: **37 clicks / 1,034 impressions / position 5.90**.
      Exact-page `fitzgerald marine reserve tide chart`: 10 / 238 / 6.97;
      `tide chart fitzgerald marine reserve`: 1 / 23 / 7.13;
      `fitzgerald marine reserve tide table`: 1 / 8 / 6.75 (42 disclosed
      query rows fetched). The answer box still leads with Oct 25 and the
      inline H/L chart ends Nov 30; its claim that December extremes are
      unavailable is now stale. Render November/December rows from current
      `daily_extremes_current_and_next_month`, verify every row, and retain
      useful October rows as clearly dated history. Recompute remaining
      counts/rankings from the actual refresh date. Preserve the Oct 18
      separation of posted hours, daylight and modeled intervals; recheck
      county hours/conditions before repeating them. Keep the existing title
      and chart intent, rather than creating a competing page or experiment.
- [x] 2026-11-09 (`248d965`): **Oregon minus-tide calendar — roll October pointers to the remaining
      November/December period.** Target `oregon-coast-minus-tide-calendar-2026`.
      Done per brief: Nov 9 framing, Nov 22–25 run + Dec 23 lead verified
      against same-day fact sheets, Sept/Oct now dated history, weekend
      claims carry explicit top-eight-selection limits, feed sentence
      verified against committed ICS files, Oregon Parks re-fetched
      (quote unchanged), no arrival-rule prose. See journal.
      Page baseline: **14 clicks / 454 impressions / position 7.27**.
      Exact-page `minus tides oregon 2026`: 1 / 21 / 8.05;
      `negative tides oregon coast 2026`: 1 / 10 / 5.50 (29 disclosed query
      rows fetched). The dated September answer box still foregrounds
      October 25; replace the current-planning pointers in lead/FAQ/weekend
      prose with current remaining-season comparisons. Keep July–October
      tables as history, validate the explicit July–December count scope,
      and check all best/first/next claims over their complete stated range.
      Keep the Dec 23 daylight-at-low qualification; remove any unsupported
      fixed arrival or route-return rules and re-fetch Oregon Parks guidance.
      Preserve September's factual repair; this is its next seasonal update,
      not a duplicate of that completed assignment.
<!-- heartbeat-2026-11-06-refill:end -->

<!-- heartbeat-2026-10-21-refill:start -->
Three ready-now factual-maintenance briefs, checked Oct 21. GSC: Web/final,
all countries/devices, Sep 22–Oct 19 inclusive Pacific dates; all 100 page
and 679 query rows fetched before filtering. The required flywheel/queries
reads found the leading clusters already served by existing pages, not
three uncovered intents. Page totals and disclosed query rows are separate;
missing rows do not prove no demand or no indexing. Preserve original
titles, URLs, publish dates, useful historical tables and gates. Recompute
from current facts at implementation, qualify full-range versus top-N
claims, re-fetch official sources and run a plain build plus factual and
wording checks. No new title/conversion experiment, shared scoring change
or owner-held Haystack/minus-tide edit. These briefs queue work; they do not
claim the public defects are fixed. Thursday Oct 22's established newsletter
ritual remains the operator's standing priority.

- [x] **First: sneaker-wave guide — separate tide arithmetic from safety.**
      **Done Oct 22 heartbeat (`615b442`):** 548 qualifying minus tides,
      164 morning / 132 afternoon hour-bin lows explicitly scoped to
      July–December; August 12 table retained as history with sunrise
      replacing arrival instructions. Removed the built-in observation
      allowance and breaker-count rule; primary research is a plausible
      mechanism, not an individual-wave forecast. Two new regressions
      fail on the old article and pass after correction. Original title,
      URL and publish date preserved; four ready briefs remain. See journal
      for fresh/committed build, source, browser and release evidence.
      Target `what-is-a-sneaker-wave`. Page baseline: 0 clicks / 129
      impressions / position 15.40. Exact-page query `sneaker wave`: 0 / 33 /
      19.12; `what is a sneaker wave`: 0 / 7 / 17.14; `what causes sneaker
      waves`: 0 / 3 / 9.33. Existing page matches the intent; this is not a
      new keyword page or a CTR experiment. Current July-26 text still
      presents August 12 as the next morning and calls 414/115 a 2026
      daylight/dawn distribution. Recompute the explicitly scoped period
      and hour bins, separate daylight overlap from daylight at low, and
      retain the August table only as verified history. Remove the claim
      that a low-minus-one-hour offset has a 20-minute safety observation
      period "already built in" or ensures time to commit to a route. At
      Newport the listed 5:46 AM offset precedes the 6:15 AM sunrise.
      Do not infer sneaker-wave probability, calm water or a safe arrival
      from tide time, depth, score or daylight. Verify the existing physical
      explanation against its primary research; safety wording must be
      tightly sourced to current NWS/NPS/state-park guidance, without new
      rescue, medical or operational safety instructions. Preserve the
      useful definition and source links; add a focused wording regression
      against the built-in-safety-time claim before publication.
- [x] **Trip-planning guide — finish the Oct 12 freshness finding.**
      **Done 2026-11-03 (`92a015b`):** lead/FAQs/body rolled to the
      remaining season; 953/548 July–December totals; Newport August
      29 raw lows vs 17 windows vs 13 daylight minus tides; Port Orford
      Dec 23 corrected to 38 min after sunset; four score components
      stated with provenance; universal arrival/route advice removed
      (NPS quote retained); weekend table arrive-by → sunset; tool
      blurbs aligned with Nov 2 corrected copy; Aug 12 worked example
      kept as dated history. New wording regression pins the class.
      Build + verify-output + 88 tests green. See journal. Original brief:
      Target `how-to-plan-a-tidepooling-trip-around-minus-tides`. No page
      row or exact-page query rows returned in this 28-day window; position
      is unavailable, not zero. Related property-level intent `best time
      to go tidepooling` is 0 clicks / 8 impressions / position 8.63, but
      cannot be attributed to this guide and already has a dedicated page.
      Promotion of the existing P2 finding, not another implementation task.
      Retire the passed August 8–14 "best remaining" lead/FAQ; retain the
      worked example as history. Recompute 940/535 totals and histograms for
      the actual July–December scope, and distinguish raw predictions from
      bounded windows (the Newport August "31 lows" claim needs checking).
      Explain a modeled below-threshold interval separately from its
      daylight overlap and low's sunrise/sunset position: Aug 12 Newport
      spans 4:30–9:15 AM but has 179 lit minutes, not an all-daylight window.
      Remove universal one-hour arrival and ebb/flood route-return advice;
      keep any current official guidance local to the named location.
      Correct the Port Orford Dec 23 "pre-sunset" claim (5:26 PM low,
      4:48 PM sunset) and all four scoring inputs/provenance without changing
      the formula. Audit full-period superlatives, top-40 selection labels,
      tool promises and FAQs; no blanket access or comfort recommendations.
- [x] **Family guide — retire July as upcoming and check weekend rankings.**
      **Done 2026-11-04 (`5002009`):** July 12 lead retired to verified
      history; remaining Nov 4–Dec 31 weekend/holiday daylight windows
      ranked with explicit range/criterion (labeled selection of 88);
      arrive-by column/rules removed (sunset column, quoted NPS guidance
      only); Newport Oct 25 "ends at dusk" corrected (low 22 min after
      sunset); after-sunset holiday lows flagged (La Jolla Thanksgiving
      +3 min, Monterey Christmas +56 min); sourced Cabrillo closure added
      (no public access Thanksgiving/Christmas; Dec 24 in-hours
      alternative); stale aggregates recomputed (9/66 best-of-month,
      20 weekend-holiday 80+ with 13 WA, Oregon's four 80+ weekend
      windows all July 12 predawn, Seattle July 20 daylight minus tides).
      New wording regression pins the class. Build + verify-output +
      all suites green. See journal. Original brief:
      Target `tidepooling-with-kids`. No page or exact-page query rows in
      the same 28 days; no family-specific query cluster established and
      average position unavailable. This is reader-facing factual upkeep,
      not a claim of measured search opportunity. The July-3 lead still
      calls July 12 the best window "left" and the ending tells readers
      to pack for it. Preserve/reverify the summer rows as history; compare
      remaining dates only within an explicit range and ranking criterion.
      Audit the 8-of-56 best-of-month selection and later 10-window/7-WA
      claims against their actual selections, not as full-calendar totals.
      Separate model scores from family suitability: the formula does not
      independently optimize naps, morning preference or route access.
      Remove the universal arrive-an-hour-before recommendation and the
      claim Newport Oct 25's 8:30 PM window end is dusk (sunset 6:15 PM;
      even its 6:37 PM low is after sunset). Monterey Dec 25's 5:53 PM low
      is also after 4:57 PM sunset. Recheck every holiday row and relevant
      land-manager hours/closures, including Cabrillo Christmas access,
      without treating La Jolla/San Diego station dates as park-opening
      promises. Retain only current sourced etiquette/safety quotations;
      no newly invented child-safety or arrival rules. Add a focused check
      for expired "best left" framing and daylight/arrival claims.
<!-- heartbeat-2026-10-21-refill:end -->

<!-- heartbeat-2026-10-19-refill:start -->
Three ready-now maintenance briefs, checked Oct 19. GSC baselines use Web/
final, all countries/devices, Sep 20–Oct 17 inclusive Pacific dates. Page
totals and page-filtered query rows are distinguished below; disclosed query
rows are incomplete and must not be summed into page totals. Leading query
clusters already have matching pages, so these are factual-maintenance
assignments, not three uncovered keyword opportunities. Sea-glass and Sunset
Bay remain the other two ready briefs. Preserve titles, URLs, original dates,
valid historical tables and gates; no new station, conversion variant or
shared-schema change. Recompute at implementation, re-fetch official sources,
and keep the owner-held Haystack/minus-tide changes out of every release.

- [x] **First: Washington king tides — finish daylight/arrival semantics.**
      **Done 2026-10-20 (`ce09f88`):** lead/FAQ/body/table labels now separate
      window daylight overlap from daylight at each low (all five La Push
      lows land 46-102 min after sunset per committed data); 'Arrive by'
      column replaced with 'Sunset'; 'show up when the window opens' removed;
      'most usable' corrected to the full-season result (La Push best is
      Feb 19, 2027, score 66; Jan 21 labeled most-lit of the five deepest);
      Oregon comparison qualified with Port Orford 4-of-5 date overlap;
      calendar promise scoped to the feed's Good-or-better filter. Side-fix
      same class in port-orford guide ('at dusk' on 38-98-min-after-sunset
      lows + same instruction). New postbuild gate scripts/wording.test.mjs
      (arrival-instruction ban + data-checked dusk claims vs civil twilight).
      Build green twice, all suites 0 fail. Original brief:
      Target `king-tides-washington-2027`. Page: 46 clicks / 2,128 impressions /
      position 5.1 (rounded); exact-page query `king tides washington 2026`:
      10 / 628 / 4.83. The Oct 19 morning verification fixed season rankings,
      monthly counts and score components; preserve those fixes and verified
      tables. A separate defect remains in the live lead: La Push Dec 23's
      -1.97-ft low is described as visible in daylight/at dusk, but committed
      data puts the low at 6:03 PM, sunset at 4:29 PM (94 minutes earlier),
      and only 39 daylight minutes elsewhere in the 3:50–8:25 PM interval.
      The same row's mechanical 5:03 PM arrive-by is after sunset. Scope:
      distinguish qualifying-window overlap from daylight at each low in
      lead/body/FAQ/table labels; remove unsupported arrival and route-use
      instructions (including "show up when the window opens") rather than
      deriving safe access from station arithmetic. Audit every listed row,
      and qualify the Oregon/Puget comparison and calendar promise: feeds
      include Good-or-better low windows, not every listed date/high/photo
      series. Keep the morning PT Mar 14 result and all correct numbers;
      check broader "most usable" claims against the full stated range or
      label the selection. Official access/safety claims need current cited
      sources; no physical access conclusion. Add a read-only regression
      check for the daylight-at-low/arrival wording class and run a plain
      build plus current tests before publication. This is unfinished factual
      work, not a rerun of the completed pre-season brief.
- [x] **Tide-table explainer — correct the worked example's arrival inference.**
      **Done Oct 20 heartbeat, `4bc5db8`:** lead/body/FAQ distinguish the
      modeled below-+1.0-ft interval from daylight, arrival and access.
      Explicitly explains 5:46 AM before the 6:15 AM sunrise; adds sunrise/
      sunset to the comparison and corrects all four score components.
      Both historical tables' existing numeric cells remain unchanged;
      full-range rankings and the 32 raw lows / 29 modeled windows / 17
      daylight windows / 13 daylight minus-tide windows are rechecked.
      Two new regressions fail on old wording and pass on the correction.
      Fresh-data and committed-data isolated builds, 83 tests, lint and
      desktop/390px checks pass. See today's heartbeat journal for release
      status. Three ready briefs remain: Glass Beach, sea-glass, Sunset Bay.
      Target `how-to-read-a-tide-table`. Page: 5 clicks / 444 impressions /
      position 10.09. Exact-page queries include `mllw meaning` 0 / 11 /
      27.91, `mllw tide` 0 / 2 / 8 and `how to read a tide chart` 0 / 4 /
      71.5; the page aggregate must not be attributed to these sparse rows.
      The Sep 25 historical-example refresh stands. Remaining defect: body
      and FAQ say arriving at 5:46 AM on Aug 12 used the window best and
      supplied a walk-out/return plan, while current Newport data gives
      sunrise 6:15 AM. An hour-before-low offset is not a route plan or
      validated arrival rule. Keep the useful Aug 10–15 historical table,
      recheck all rows and December comparison, and separate modeled
      intervals, sunrise/sunset and actual access. The score paragraph also
      incorrectly says every input is a NOAA prediction or solar position:
      code includes weekend/holiday timing and regional seasonComfort in
      addition to depth and daylight. Correct all score components and
      provenance without changing the formula. Re-fetch NOAA datum/cycle
      sources; preserve the original date/title/gates, set updated only for
      real changes, and run a plain build plus factual/wording checks.
- [x] **Glass Beach — retire the four passed "remaining" windows.**
      **Done 2026-10-21 (`76ae810`):** lead/FAQ/section now state zero
      qualifying 2026 windows remain (Oct 21 fact sheet: every remaining
      below-+1-ft interval has 0 daylight minutes; verified independently
      against committed windows). Four passed rows kept as a dated,
      re-verified record. Chart rolled Sep 22–Oct 31 → Oct 21–Nov 30
      (41 days; 24 minus tides all 8:11 PM–3:07 AM; deepest −3.51 ft
      Nov 25). 2027 lowest-five re-verified; added Jan 16, 2027
      first-qualifying-window note. All four sources re-fetched 200 and
      spot-checked. Build + verify-output + all test suites green.
      Original brief:
      Target `glass-beach-port-townsend-low-tide-2026`. Page: 6 clicks / 106
      impressions / position 6.54. Property-level query `glass beach port
      townsend tide chart`: 0 / 22 / 8.5; NOT attributed to this page.
      Its exact-page disclosed chart query `glass beach tide chart` is only
      0 / 1 / 3. The Sept 22 chart addition stands, but lead/FAQ/heading
      still call Sep 22 and Oct 5–7 remaining opportunities. All have passed;
      today's complete Oct 19–Dec 31 station-window scan has zero qualifying
      >=30-minute daylight overlaps. Scope: retain the four rows as clearly
      dated history, lead with the actual remaining period, and roll the
      daily high/low chart from the implementation date through the latest
      complete fact-sheet month (currently Nov 30, not invented December
      dailies). Recheck selected 2027 rows and full-range ranking language;
      verify raw-low versus modeled-window counts. Keep the explicit warning
      that the +1-ft filter does not establish Glass Beach passability,
      closure, departure or turnaround time; re-fetch North Beach sources.
      Preserve title/URL/gates and the distinct Fort Worden framing. Plain
      build, row-by-row recomputation and honest updated date required.
<!-- heartbeat-2026-10-19-refill:end -->

<!-- refill-2026-10-16:start -->
Three ready-now factual-maintenance assignments, added Oct 16 under §2a.
GSC evidence: Web/final, all countries/devices, 28-day window Sep 16–Oct 14
(the script queries 30→2 days ago; GSC lags ~2 days). Page rows are exact-URL
28-day aggregates from `pages 28`; query rows from `queries 28`/`flywheel 28`
are property-level and NOT attributed to any single page. Missing or zero
rows do not prove absent demand or indexing state. Standing rules: preserve
titles (unless demonstrably inaccurate), URLs, original publish dates, valid
historical tables and existing gates; recompute every number from current
`docs-internal/facts/` at implementation (not from these briefs); re-fetch
official access/safety sources at write time; distinguish raw lows, modeled
windows and ≥30-min daylight overlap from daylight at the low; never derive
access, arrival or route claims from tide arithmetic. One article per run;
no new station, conversion variant, schema change, or any touch of the
owner-held Haystack/minus-tide working-tree edits.

- [x] **Acadia guide roll-forward: the Sept 20–Oct 31 chart expires Oct 31.**
      **Done 2026-10-17 (`15d6cd8`):** lead/FAQ/description rolled to Oct 25
      best-remaining window (verified across all 98 remaining windows, not
      top-N); chart recomputed to Oct 17–Nov 30 (45 days, 174 extremes) —
      December dailies are not in the fact sheet yet, so the brief's Nov 1–
      Dec 31 range was not computable; monthly table covers December and was
      verified unchanged. Sunset labels from committed window data (Dec 24
      low after sunset, Dec 23 nine min before). All four NPS sources
      re-fetched; parking season re-quoted; Route 102A storm caveat added as
      a quote. Species re-dated Oct 17. Build + verify + 65 tests green.
      Original brief:
      Target `acadia-tide-pools-bar-island-ship-harbor`. Premise verified
      Oct 16: the lead still names Sunday Sep 27 as the best remaining
      window (passed), and the full high/low chart covers Sep 20–Oct 31
      only, computed Sep 20. Demand: page 22 clicks / 1,176 impressions /
      position 7.8 (3rd-highest click earner); flywheel queries "acadia
      national park tide chart" (1 click / 1 imp / pos 11), "acadia tide
      chart" (0 / 3 / 15.0), "bar island trail tide chart" (1 / 4 / 14.5).
      Scope: archive the passed September framing honestly, recompute the
      chart and monthly-best table forward from current `bar-harbor-me`
      facts (Nov 1–Dec 31; state the exact computed range and date), check
      every remaining "best/first/last" claim against the full range and
      sunset times (late-fall Maine lows will often be after sunset —
      label daylight overlap vs light at the low), re-fetch the NPS Bar
      Island / Ship Harbor / Wonderland pages and the paid-parking season
      (listed as ending Oct 31 — re-verify, don't assume), and quote
      crossing-safety language verbatim from NPS only. Honest `updated:`.
- [x] **Fitzgerald guide roll-forward: September dusk-run lead has passed.**
      **Done 2026-10-18 (`a62c4f4`):** lead/FAQ rolled to the Sun Oct 25
      near-term pick (−0.52 ft, 4:59 PM, 3 h 10 min inside the 6 PM close);
      chart recomputed Oct 18–Nov 30 (December dailies not in the fact
      sheet — monthly table carries December, stated in the article);
      what's-left table recomputed as all 20 remaining ≥60-score windows
      with per-row sunset notes; eight-deepest + monthly tables verified
      unchanged; hours ladder (6 PM Oct 12–Nov 1, 5 PM Nov 2–Feb 2027),
      regulations, parking, groups and FMR safety quote re-fetched at the
      sources; minus-count FAQ now 31 from Oct 18 (5/12/14). Build +
      verify + 79 tests green. See 2026-10-18 journal.
      **Same-day correction (`47fad24`):** the new chart/tables stand, but
      the lead's "whole event inside" claim did not match them. Corrected
      interval-vs-hours arithmetic and access implications; removed the
      inferred arrival-time allowance and non-government safety quote.
      July–December ranking and all four score components are explicit.
      Target `fitzgerald-marine-reserve-tide-pooling-2026` (updated
      2026-09-17). Premise verified Oct 16: the bolded lead still frames
      "the rest of September and all of October" with the Sep 27–30 dusk
      run as current, and the day-by-day chart ends Oct 31. Demand: the
      site's largest flywheel cluster — "fitzgerald marine reserve tide
      chart" 4 clicks / 192 imp / pos 8.1, plus variants (tide chart
      reversed 2/10/8.4, tides 0/8/9.4, tide schedule 0/6/8.2, jv/j v
      variants 1/15/7.5 and 1/3/6.3); page 39 clicks / 1,142 imp / pos 6.1.
      Scope: archive the September run as passed, roll the chart forward
      from current `pillar-point-ca` facts (Nov–Dec; state computed range),
      re-verify the San Mateo County Parks seasonal hours ladder at write
      time (article asserts 6 PM from Oct 12, 5 PM from Nov 2–Feb — the
      posted-hours column depends on it), recheck the eight-deepest-lows
      table and every inside-posted-hours verdict against current facts,
      and audit king-season rows against sunset (an in-hours low can still
      be after dark in December). Hours are gate times, not reef access
      or walking-time claims. Honest `updated:`.
- [x] **Washington king tides: pre-season verification pass, never updated.**
      **Done 2026-10-19 (`d115304`):** all three station tables (highest-5
      highs, deepest daylight lows, La Push lowest-5), the Seattle/PT
      zero-daylight Nov-Dec counts (21/21 and 22/22 sub-+1 ft lows) and the
      Jul 14 Seattle -3.80 ft comparison match Oct 19 fact sheets exactly —
      tables unchanged, computed-2026-09-04 footnotes stay honest. Three
      full-period fixes: PT "most usable king-season window" was a
      top-5-by-depth selection error (season best is Mar 14, 2027, -0.71 ft,
      score 69, verified max across all 35 PT season windows; Feb 15's 65
      retained as the near-term alternative); La Push "6-7 a month through
      winter" corrected to 6-8 Oct-Jan then 14 Feb / 24 Mar (counts from
      committed window data); score footnote now names all four components
      (same class as the Oct 18 Fitzgerald fix). Sea Grant + MyCoast
      re-fetched 200: 2026-27 photo dates still unposted, FAQ re-dated
      Oct 19. All four NOAA quotes found verbatim on live pages. NPS
      conditions.htm: Mora Road open (no road claim in this article).
      Honest `updated: 2026-10-19`. Build + verify + all test suites green.
      Original brief:
      Target `king-tides-washington-2027` (published 2026-09-04, no
      `updated:` yet). Premise: the Nov 23–27 window opens in ~5 weeks;
      every table was computed in early September and has never been
      rechecked against a later refresh. Demand: "king tides washington
      2026" is the property's top query, 11 clicks / 846 imp / pos 5.7;
      page 42 clicks / 1,765 imp / pos 4.9 (2nd-highest click earner).
      Scope: verify (not rewrite) — recompute the Seattle / Port Townsend /
      La Push peak-high and daylight-window tables against current facts
      and correct any drift; recheck the "zero daylight windows Nov–Dec at
      Seattle and Port Townsend" claim against current month data; re-fetch
      the official WA king-tides photo-initiative dates cited; confirm the
      La Push section's numbers and sunset comparisons; keep the Mora Road
      context consistent with the Oct 18 evidence: the NPS road-status page
      lists Open (Oct 15); conditions.htm now also says Open (Oct 17) and no
      longer carries the construction notice, while the Rialto route page
      remains dated Jul 31 with the expired notice. Re-fetch both road and
      route sources at implementation; road status does not prove passage. If
      nothing has drifted, a no-change verification is a valid outcome:
      journal it instead of forcing an edit, and only set `updated:` on
      real changes. This brief is §2b-adjacent: if a ≥90 window or king
      tide lands within 14 days, §2b outranks it.
<!-- refill-2026-10-16:end -->

<!-- heartbeat-2026-10-11-refill:start -->
Three ready-now factual-maintenance assignments, checked Oct 11. Exact-page
GSC baselines: Web/final/all countries/devices, Sep 12–Oct 9 versus
Aug 15–Sep 11 (Pacific reporting dates). All three reveal no exact-page
query rows. No-row pages mean zero observed clicks/impressions in this
response, with CTR/position unavailable, not proven absence of demand or
proof of indexing status. Property-query metrics below are not attributed
to these guides. Preserve titles unless demonstrably inaccurate, URLs,
original publication dates, useful historical tables and existing gates.
Recompute full relevant ranges from current facts/data and re-fetch official
access/safety sources at implementation. One article per run; no new station,
conversion variant, schema change or owner-held Haystack/minus-tide patch.
Sea-glass and Sunset Bay's remaining full refresh are the other two ready
briefs. These known factual issues outrank speculative tiny-sample title tests.

- [x] **First: storm beachcombing — reconcile counts, dusk and arrival claims.**
      **Done 2026-10-14:** all brief items implemented and re-verified against
      Oct 14 facts/data — raw-low vs modeled-window labels (64/63 La Push,
      69/68 Port Orford Oct–Dec; Dec 19 raw/18 windows at La Push), whole-month
      daylight totals confirmed and labeled as ≥30-min-overlap calendar-month
      counts, per-row sunset check (nine of ten lows after sunset; Port Orford
      Jan 21 5:12 PM low vs 5:16 PM sunset is the exception — prior 5:17
      inference fixed), arrive-by instruction removed (after sunset in five of
      ten rows; offset ≠ access/surf advice), all eight sources re-fetched with
      quotes verbatim, Mora Road closure retained (NPS page updated Oct 13
      still posts it; Oct 15 = scheduled end, not reopening). Build + verify
      green. The shared-schema audit stays separate (P2).
      Target `storm-beachcombing-winter-swell`; cluster/reader need: winter
      beachcombing and daylight planning, with no revealed exact-page query
      cluster. Page baseline 0 clicks / 9 impressions / 0% CTR / position
      7.33; prior 0 / 8 / 0% / 5.25. This implements the Sep 29 P2 consumer
      finding; the broader shared-schema audit stays separate. The Sep 29
      update was access-only, not verification of the numerical content.
      Full Oct–Dec data has 64 raw La Push lows below +1 ft versus 63
      modeled windows, and 69 versus 68 at Port Orford. Label each quantity
      precisely. Existing whole-month daylight-overlap totals still match:
      La Push 19 qualifying / 12 minus; Port Orford 29 / 23. Do not relabel
      these as remaining counts: Oct 11–Dec 31 is respectively 16 / 11 and
      27 / 22. Qualifying means >=30 minutes of overlap, not daylight at low.
      Recheck all ten king-season rows and use actual sunset timestamps:
      nine lows occur after sunset; Port Orford Jan 21 is the exception
      (5:12 PM low, 5:16 PM sunset, not the inferred 5:17). Remove the final
      instruction to be on low gravel by the table's arrival offset:
      Port Orford Dec 24 arrival is 5:14 PM AFTER 4:48 PM sunset, and
      La Push Dec 23 arrival is 5:03 PM AFTER 4:29 PM sunset. An offset is
      not route/access/return advice, and a tide prediction cannot establish
      calm surf after a storm. Re-fetch NWS/NPS and other factual sources;
      retain the Mora Road closure until reopening is officially confirmed.
      Preserve dated historical tables where valid, and explicitly qualify
      comparisons, daylight and any remaining-season lead/FAQ promises.

- [x] **Cabrillo — replace the incomplete six-date premise and passed next low.**
      **Done Oct 14 heartbeat (`5d105f4`, verified live):** complete
      Oct 14–Dec 31 negative-low-time selection = 21 (09:00–<16:30,
      holiday exclusions), explicitly not available shore time. Removed
      firm arrival / Dec 23 best-window claims, archived Sep 27, clarified
      partial July versus whole-month counts, daylight and January scope.
      Valid historical table values, title and calendar gate preserved.
      Clean build, 65 tests, dated numerical/schema/link check and
      desktop/mobile browser checks passed; all six primary sources 200.
      Revisit date-sensitive framing around Nov 1, not a conversion verdict.
      Target `cabrillo-tide-pools-2026`; query intent: Cabrillo tide-pool
      chart and park-hour constraints. No page row in either baseline.
      Property query `cabrillo tide pools tide chart` has 0 clicks / 7
      impressions / position 12.71, but is NOT attributed to this guide.
      The lead/description/FAQ call six dates the remaining usable set;
      the full Oct 11–Dec 31 station dataset contains 44 daylight-overlap
      windows, 33 minus (neither number establishes access). Omitted minus
      examples Nov 7 (-0.173 ft, 2:07 PM), Nov 8 (-0.367, 2:43 PM),
      Nov 22 (-0.480, 1:40 PM) and Nov 23 (-1.032, 2:24 PM) fall within
      the article's stated hours. Re-fetch NPS hours/holidays/fees before
      defining a current selection; do not call time arithmetic usable access.
      Archive Sep 27 as passed, replace the September-forward link, and
      remove its firm 3:22 PM arrival instruction. Audit all first/only/best
      claims across the full applicable range, not a top-N facts list:
      the existing clipped table itself gives Dec 22 290 minutes versus
      Dec 23 250 and Dec 24 205, contradicting an unqualified best-full-window
      claim for Dec 23. These are modeled overlaps with stated hours, not
      available shore time. Distinguish raw lows from modeled windows;
      retain valid summer history, qualify the 2027 outlook and date species.

- [x] **Pillar Point — archive the August dawn run and distinguish winter dusk.**
      **Done Oct 15 heartbeat (`9f1ccba`):** full Oct 15–Dec 31 counts
      70 modeled / 40 daylight-qualified / 31 minus with overlap; eight
      deepest selected lows include five after sunset. Preserved historical
      eight-row tide and ten-row species tables; corrected Aug 10–31's
      modeled count 17 -> 18 against both original and current data.
      Removed unsupported walk/arrival/light-angle claims; re-fetched
      harbor/MSI/state/county/NPS sources and distinguished nearby MPAs.
      Title, URL, original date and gates unchanged. Build/65 tests,
      four-table numerical/schema/link check and desktop/mobile checks
      passed; nine cited URLs HTTP 200. Release evidence in the journal.
      Revisit date-sensitive framing around Nov 1, not an experiment verdict.
      Target `pillar-point-tide-pools-2026`; query intent: Pillar Point
      reef tide times/daylight. No page row in either baseline; the visible
      property query `pillar point tide chart` is only 0 clicks / 1
      impression / position 30, NOT attributed to this guide. Do not
      borrow the station/month pages' substantially larger impressions.
      Lead/description/FAQ and the August–September best-eight table still
      present August 11–14 as upcoming. Preserve that table as dated history;
      rebuild remaining-season framing from the complete range. Oct 11–Dec 31
      currently has 74 modeled windows, 43 with >=30 daylight minutes,
      34 of them minus; do not call 74 exhaustive raw lows. Dec 24's
      -1.904 ft low at 5:10 PM is AFTER 4:57 PM sunset despite 157 daylight
      minutes earlier. Dec 23 is -1.855 ft at 4:22 PM, before 4:56 PM
      sunset (score 82); check the whole range before calling it best.
      Check Nov 25 and Christmas dusk claims too. Re-fetch official harbor,
      county and state access/protection sources; do not infer a safe walk
      or return margin from a one-hour offset. Keep the Aug 10 species
      snapshot explicitly historical or replace it with freshly dated
      observations; remove unsupported current-species/light-angle claims.
<!-- heartbeat-2026-10-11-refill:end -->

<!-- heartbeat-2026-10-09-refill:start -->
Three ready-now factual-maintenance briefs, verified Oct 9. Baselines are
exact-page Web/final GSC Sep 9–Oct 6 versus Aug 12–Sep 8, all countries and
devices, Pacific reporting dates. Preserve URLs, original publication dates,
valid historical tables, October charts and working gates. Recompute from
current facts plus the full modeled-window range at implementation; re-fetch
official access sources then. No new article, station or conversion variant;
do not include owner-held Haystack/minus-tide patches. The other two ready
briefs remain sea-glass and Sunset Bay.

- [x] **First: Puget Sound calendar — archive the passed October overlaps.**
      **Done 2026-10-10** (`877ef41`): lead/FAQ/closing reframed as of
      Oct 10, zero qualifying daylight windows Oct 10–Dec 31 verified
      against the full windows range; description promise removed; all
      402 chart extremes, monthly counts and 2027 milestones re-verified
      unchanged; title/slug/charts/gates preserved; NPS + Fed sources
      re-fetched 200.
      Target `puget-sound-low-tide-calendar-2026`. Current 2 clicks / 109
      impressions / 1.83% CTR / position 6.75; prior 4 / 252 / 1.59% / 6.17.
      Sole revealed exact-page query: `tide chart seattle`, 0 clicks / one
      impression / position 7. Property-wide `puget sound tide chart 2026`
      has 0 / 15 / position 11, but those are NOT attributed to this page.
      Lead, FAQ and closing still say Port Townsend retains Oct 5; the
      current Oct 9–Dec 31 full-range scan has zero >=30-minute daylight
      windows at both stations. Archive the passed framing; zero qualifying
      daylight windows does not mean zero lows or zero modeled night windows.
      Keep the useful complete high/low charts through Oct 31 and the title;
      adjust description only to remove an inaccurate remaining-window promise.
      Recheck the full 2027 return schedule: first qualifying minus windows
      in the current dataset are Port Townsend Jan 17 (-0.479 ft, 5:40 PM,
      sunset 4:47 PM, 63 daylight minutes) and Seattle Feb 15 (-0.473 ft,
      5:52 PM, sunset 5:32 PM, 78 daylight minutes). Those lows are AFTER
      sunset; overlap is earlier, not daylight at the low. Verify all later
      first/best/Exceptional claims across the complete relevant period.
      Keep the two station gates and the explicit access/arrival caveats.

- [x] **Port Townsend guide — retire four remaining windows; qualify dusk.**
      **Done 2026-10-10 heartbeat (`aab6f6d`, verified live):** archived the four passed windows;
      verified zero daylight-qualifying windows Oct 10–Dec 31 and the
      first 2027 Good window on Feb 15. Jan 18 / Feb 17 lows are explicitly
      after sunset; arrival offsets are not access instructions. Rechecked
      official park/county/NPS sources and dated the current species snapshot.
      Original title/date/slug/gate and all four tables preserved; 156 chart
      extremes and 16 window rows recomputed, build/63 tests/schema/41 links
      and desktop/mobile checks passed. Three ready briefs remain: Port
      Orford, sea-glass and Sunset Bay's full access/remaining-season refresh.
      Target `port-townsend-fort-worden-tide-pools-2026`. Current 0 clicks /
      7 impressions / 0% CTR / position 6.43; prior 0 / 10 / 0% / 4.60.
      No query rows revealed; low exposure is not evidence for a title test.
      Description, lead, FAQ and section still call Sep 22 / Oct 5–7 four
      remaining windows. All are past; archive this table explicitly and
      recompute the remaining count (zero daylight-qualifying windows on
      Oct 9–Dec 31). Preserve the complete high/low chart through Oct 31,
      current title, historical September record, slug and station gate.
      The Feb 17, 2027 low is -1.635 ft at 7:06 PM, AFTER 5:36 PM sunset,
      with only 57 daylight minutes earlier in the window; Jan 18 is
      -1.457 ft at 6:32 PM, AFTER 4:49 PM sunset (39 daylight minutes).
      Remove the implication that those low instants occur in evening light;
      do not substitute a score or one-hour arrive-by label for safe access.
      Re-fetch Fort Worden, Jefferson County and the cited NPS page; keep
      jurisdiction-specific hours separate, and do not present Point Reyes
      guidance as a verified Port Townsend arrival/turnaround rule. Date
      or refresh the species snapshot rather than calling old counts recent.

- [x] **Port Orford — correct summer/winter scope and July/August premise.**
      **Done 2026-10-11 (`0a7d012`):** lead/description/FAQ corrected with an
      explicit in-body correction note (Jul 14 −2.459 beat Dec 24 −2.211; the
      0.47-ft margin was vs Aug 12 only); new Oct 11–Dec 31 remaining table
      (27 qualifying / 22 minus, Dec 22 the sole before-sunset deep low);
      July tables archived verbatim as dated history; species re-dated to the
      Oct 11 snapshot (15 reports / 9 taxa) with the "nobody is looking"
      inference removed; cross-station king-season and morning-minus claims
      re-verified against full window data; all six access sources re-fetched,
      quotes held. Title/URL/date/gate preserved. See 2026-10-11 journal.
      Original brief:
      Target `port-orford-tide-pools-2026` (published Jul 21, no updated date).
      No exact-page GSC row in either complete requested period; zero
      observed impressions/clicks, CTR/position unavailable, no query rows.
      This is factual maintenance, NOT demonstrated search demand. The
      live Yaquina related-guide block also exposes its stale description.
      Lead/description/FAQ claim Dec 24 is the year's deepest daylight low
      and nearly half a foot deeper than anything summer offered. Current
      Jul 1–Dec 31 facts contradict that: Jul 14 -2.459 ft vs Dec 24
      -2.211 ft. The 0.47-ft advantage is against Aug 12 only, not summer.
      Scope superlatives to a verified period; retain valid historical rows
      but replace July/August near-term framing with remaining-season data.
      Oct 9–Dec 31 has 29 qualifying windows, 23 minus; Dec 24's 6:14 PM
      low follows 4:48 PM sunset (69 minutes of earlier daylight overlap).
      Recheck all low-at-daylight claims, especially Dec 22 / Jan 21, across
      full data rather than top-five lists. Refresh/date species and remove
      unsupported inferences that sparse observations mean nobody visits or
      records the coast. Re-fetch official reserve/park sources; do not turn
      tide windows or arrive-by fields into opening times or walking margins.
      Keep title unless a direct factual correction requires a narrow change;
      preserve original date/URL/gate and verify description, FAQ and links.
<!-- heartbeat-2026-10-09-refill:end -->

<!-- heartbeat-2026-10-05-refill:start -->
Three ready-now maintenance briefs, verified Oct 5. GSC is exact-page
Web/final Sep 6–Oct 3 versus Aug 9–Sep 5, all countries/devices; dates use
Search Console's Pacific reporting basis. Page exposure is not a newly
discovered keyword cluster. The flywheel's leading chart/king-tide intents
already have matching pages. Preserve each slug, original publish date,
historical tables and gates; recompute from current facts/full window range
and re-fetch official sources at implementation. Do not publish owner-held
Haystack/minus-tide work. These briefs do not reopen conversion experiments.

- [x] **First: Oregon hub — correct residual summer/winter superlatives.**
      **Done 2026-10-06 operator (`7e4b4a8`):** all three false claims
      retired and the Jan 21 exception claim re-scoped (PO Dec 22 −1.63 ft
      low is also in daylight); every replacement verified against full
      unfiltered window data; Oct-5 title/table/access work preserved.
      See 2026-10-06 journal. Original brief:
      Target `best-tide-pools-oregon-2026`. Current 0 clicks / 18 impressions /
      0% CTR / position 7.22; prior period no impressions. Revealed queries
      are sparse (three one-impression rows, including `tide tables port
      orford` at position 17); no keyword-growth inference. This is a narrow
      follow-up to today's completed August-premise refresh, not a repeat.
      Live copy still says Christmas at Port Orford is deeper than anything
      summer offered, August 12 scored best in the second half at every
      station, and August was the year floor north of Newport. All conflict
      with Jul 1–Dec 31 fact sheets/full modeled windows: PO Jul 14 −2.459 ft
      versus Dec 24 −2.211; Newport Jul 15 −2.522 versus Aug 12 −1.913;
      Garibaldi Jul 15 −2.349 versus Aug 12 −1.767. All four OR July minima
      scored 90, above Aug 12's 80/81/88/85. Limit August/winter comparisons
      explicitly to the displayed August run; otherwise verify the full
      relevant period. Keep July–December distinct from an entire year and
      predictions distinct from observations. Audit other only/best claims,
      especially Jan 21's selected king-season row. Preserve today's new
      title, remaining-date table and access-source work unless a directly
      related factual correction requires a change. Regression-check the
      four-station minima/scores and sunset labels; no general rewrite.

- [x] **Washington comparison — roll past the September/Oct 5 premise.**
      **Done 2026-10-08 heartbeat:** title's expired September removed;
      remaining range explicitly Oct 8–Dec 31. Full-range recomputation:
      La Push 19 daylight-qualifying / 12 minus windows, 11 lows after
      sunset; Port Townsend and Seattle zero daylight-qualifying windows
      now that Oct 5–7 have passed (night lows still occur). Archived Sep 27
      and Oct 5; retained all historical numerical rows, original publish
      date, description, URL and gates. Official access sources rechecked;
      Mora Road closure still listed, Oct 15 not a confirmed reopening.
      Build, 63 tests, source/table/schema/link and desktop/mobile gates
      passed. See Oct 8 heartbeat journal for release and baseline.
      Original brief / historical Oct 5 baseline:
      Target `best-tide-pools-washington-2026`. Current 0 clicks / 49
      impressions / 0% CTR / position 5.98; prior 1 / 42 / 2.38% / 5.90.
      Visible `best tide pools washington coast`, `best tide pools washington
      state`, and `best tidepooling washington` each have one impression at
      positions 2/4/4, zero clicks; `how about october 4` has one at 3, not
      enough to define a new intent. Title still says September; the
      remaining counts include Sep 27 and Port Townsend's now-passed Oct 5
      window. Recompute the actual remaining range at write time and archive
      passed rows. Oct 6–Dec 31 reference: La Push 19 qualifying modeled
      windows, 12 minus; 11 of those lows after sunset, Dec 21's −0.659 ft
      low 4:26 PM just before 4:28 sunset. Puget has no minus windows in
      that range but still has positive qualifying windows: Port Townsend
      Oct 6 +0.280 ft / 67 daylight min and Oct 7 +0.876 / 45; Seattle
      Oct 6 +0.509 / 89. Do not turn zero minus windows into zero qualifying
      windows. Keep the three-station scope, July 14 publish date and gate;
      title change only to remove the expired month. Re-fetch NPS Mora/
      Second Beach and state/city access sources; Oct 15 is a construction
      estimate, never an automatic reopening. No route/access inference
      from a window score or arrive-by field.

- [x] **Yaquina Head / Otter Rock — retire July/August and summer hours.**
      **Done 2026-10-09 operator:** led with the remaining-2026 dusk table
      (eight deepest qualifying windows, low-vs-daylight column; Dec 21 the
      sole low before dark), archived both July/August tables verbatim as
      dated history, corrected the unscoped "year's deepest daylight low"
      claim (Jul 15 −2.52 ft leads the Jul–Dec fact sheets, not Aug 12
      −1.91), updated BLM hours to the posted 8–6 Mon–Thu / 8–7 Fri–Sun
      schedule (summer 8 PM close retired; Thanksgiving/Christmas closures
      noted), re-dated species to the 60 days before Oct 9 (nudibranch
      sweep broken: dogwinkle/chiton/scallop entered), fixed the punchbowl
      quote to "thundering roar", added the dated restroom-repairs
      advisory, de-universalized arrival wording, and scoped the Jan 21/22
      2027 claims to the king-season top-5 with scores. All three official
      sources re-fetched at write time. See 2026-10-09 journal.
      Original brief:
      Target `yaquina-head-otter-rock-tide-pools-2026` (published Jul 17).
      Current 0 clicks / 17 impressions / 0% CTR / position 10.41; prior
      no impressions. Sole revealed query `newport oregon tide chart 2026`
      has one impression at position 5, zero clicks. Description calls
      Aug 12's −1.91 ft the 2026 deepest; lead/body still say August is left,
      "this month" is July and to set an August alarm. Jul 1–Dec 31 minimum
      is instead Jul 15 −2.522 ft. Re-verify and retain historical tables,
      lead with the remaining dates, scope all superlatives to the verified
      period, and distinguish daylight overlap from daylight at the low.
      Oct 6–Dec 31 deepest qualifying Newport low is Dec 23 −1.910 ft at
      5:53 PM, after 4:39 sunset (60 daylight minutes in the window).
      BLM fetched Oct 5 says 8 AM–6 PM Mon–Thu / 8 AM–7 PM Fri–Sun;
      summer 8 PM closing is expired. Re-fetch BLM and Oregon Parks at
      implementation; preserve holiday exceptions and do not equate a low
      shortly before closing with sufficient visit/return time. Remove
      unsupported universal arrival/turnaround claims; refresh or explicitly
      date species observations. Keep title unless directly inaccurate,
      preserve the Newport gate, and verify external links/FAQ schema.
<!-- heartbeat-2026-10-05-refill:end -->

<!-- heartbeat-2026-10-03-refill:start -->
Three additional ready-now assignments, verified Oct 3. GSC numbers below
are exact-page Web/final Sep 2–29 (all countries/devices), not estimates of
human demand. These are factual-maintenance briefs, not conversion/title
experiments; no new page or expanded station coverage. Recompute at write
time, re-fetch official sources, preserve slug/original publish date/gates,
and update `updated:` only with a material edit. Do not include either
owner-held Haystack/minus-tide patch. Together with sea-glass and Sunset Bay,
the queue has five distinct writable assignments; generic refresh headings
and November's preview do not count.

- [x] **Agate guide — distinguish winter daylight overlap from daylight
      at low water.** **Done 2026-10-04 operator** (`fe2b548`): low-vs-sunset
      column added to both tables (nine of ten shortlist lows after sunset;
      only PO Jan 21, 2027 before dark), overlap labeling throughout, July
      counts 18/19 per current fact sheets, arrival wording de-scoped from
      access claims, OAR + Travel Oregon re-verified. See 2026-10-04 journal.
      Original brief: Target `agate-hunting-oregon-coast` (published Jul 3).
      Current exposure: 5 clicks / 160 impressions / 3.13% CTR / position
      6.48; prior Aug 5–Sep 1: 8 / 176 / 4.55% / 6.97. No query rows
      revealed for this page; do not invent an agate-query cluster.
      Lead and FAQs still call Port Orford's Dec 24 6:14 PM low the
      deepest "daylight low". Current committed data puts sunset at
      4:48 PM (69 daylight minutes in the surrounding window), so the
      low itself is after sunset. Re-verify all ten selected king-season
      rows, label daylight-at-low separately, retain the shortlist scope
      of the Jan 21 best-score claim, and recheck July–December counts.
      Remove or qualify the prose's blanket winter arrival instruction:
      window geometry is not route access or a walking-time assurance.
      Re-fetch the Oregon rule and Travel Oregon source at implementation;
      do not infer collection permission from a tide score. Keep title
      unless a direct factual correction requires a narrowly related edit.

- [x] **Oregon comparison hub — retire its still-upcoming August premise.**
      **Done 2026-10-05 operator (`df2d7c7`):** title clause, description,
      lead, FAQs and expired featuredRoundup retired; remaining Oct 5–Dec 31
      picture recomputed (all four deepest qualifying lows after sunset;
      deepest in-daylight low PO Dec 22 −1.63 ft 4:39 PM; daylight minus-low
      counts 8/4/2/0 south to north). August rows kept as re-verified
      history; king-season staircase re-verified with after-sunset labels.
      BLM fall hours re-fetched (gate constraint flips to closing time);
      Haystack/Otter Rock/Cape Arago rules re-fetched; Cape Arago parkId=66
      added to sources. Held patches excluded via stash during build.
      See 2026-10-05 journal.
      Original brief: Target `best-tide-pools-oregon-2026` (published Jul 19,
      no updated date). Current exposure: 0 clicks / 10 impressions / 0% CTR /
      position 5.90; no prior-period page row returned. Only revealed
      query is `sept 29` (1 impression / position 6), not evidence for a
      new keyword page. Title/description/lead/FAQ and `featuredRoundup`
      still promote Aug 11–14 as the remaining run; body even says
      "If you can't wait until August". Bounded factual roll-forward:
      replace the passed upcoming premise (including the stale title
      clause, not an SEO variant), archive August rows only after
      re-verifying them, retire expired featured metadata, and recompute
      remaining-2026 windows across the four existing stations. State
      July–December scope and ≥30-minute daylight-overlap eligibility;
      label after-sunset lows. Re-fetch BLM/park access and collection
      sources: July's summer gate schedule cannot stand in for October.
      Keep the Haystack local hold separate; no publication of that patch.

- [x] **Best-time explainer — daylight-at-low and universal arrival
      wording audit.** **Done Oct 4 heartbeat (`db97270`):** preserved and
      recomputed both 548-window tables; explicitly labeled Oct 5 Port
      Townsend's pre-sunrise low and added four California low-vs-sunset
      rows (Monterey/Pillar Point after dark). Bar Harbor reconciled to
      232 modeled windows, 52 daylight-overlapping minus windows, 34 with
      lows at noon or later. Replaced universal one-hour/access claims
      with the fixed-offset limitation; fresh NPS quotation local to Acadia.
      Title change retires the factual "One-Hour Rule" claim, not a new
      SEO experiment. Original date/slug preserved; `updated: 2026-10-04`.
      Isolated build, 56 tests, lint, fact/schema/link and desktop/mobile
      checks passed. See journal for release and measurement evidence.
      Three ready briefs remain: Oregon hub, sea-glass, Sunset Bay.
      Original brief: Target `best-time-to-go-tide-pooling` (updated
      Sep 6). Current exposure: 1 click / 29 impressions / 3.45% CTR /
      position 5.03; no prior-period page row returned. Revealed queries
      `best time to go tide pooling` and `best time to go tidepooling`
      each have only 1 impression, positions 6 and 4, zero clicks.
      Keep the already-correct Jul 1–Dec 31 / 548-window period contract.
      The lead/FAQs call these daylight tides, yet the Oct 5 Port Townsend
      example bottoms at 5:48 AM before 7:16 AM sunrise (39 minutes of
      window daylight). The California Christmas-Eve paragraph calls all
      four station minima daylight lows, although Monterey 5:06 PM and
      Pillar Point 5:10 PM follow 4:57 PM sunsets. Reconcile those labels
      against complete current station windows, not just top-N lists.
      Audit the universal one-hour arrival/return advice and broad
      "almost any low"/winter-access claims; a computed offset is not
      access, a safe turnaround rule, or evidence of daylight. Keep any
      official Acadia timing quotation local to Acadia and re-fetch it at
      write time; remove unsupported generalizations rather than inventing
      new advice. Preserve existing numeric tables if still verified;
      no conversion or keyword experiment from this small sample.
<!-- heartbeat-2026-10-03-refill:end -->

<!-- operator-2026-09-30-refill:start -->
- [x] **Golden-hour photography calendar — retire the passed August 10–13
      "last of 2026" premise** (Sep 30 §2a refill; maintenance, not a new
      page). **Done 2026-10-02 (`d5e36d9`):** recomputed from current fact
      sheets + committed windows — zero dawn-side windows remain in 2026 at
      all four stations; all 19 remaining Good+ windows are sunset-side
      minus tides at Monterey/La Jolla (best La Jolla Dec 25 −1.72 ft,
      score 90). Score-ranked remaining-2026 tables per station; August
      tables kept as labeled history, re-verified row by row. La Push
      monthly counts Oct 3 / Nov 5 / Dec 4; NPS Mora closure re-fetched,
      Oct 15 scheduled end stated as unverified reopening. Build +
      verify-output + 56 tests green; title/slug/date kept. See journal.
      Original brief: Target `golden-hour-low-tide-photography-calendar-2026`;
      exact GSC Sep 29 read: 0 clicks / 18 impressions / pos 5.11; no page
      query rows revealed. Updated 2026-08-02. The description, lead,
      four FAQs and closing all still present August 10–13 at La Push /
      Garibaldi as the remaining "last dawn run" of 2026 — seven weeks
      past. Recompute what actually remains from the
      `golden_hour_overlaps_next120d_top6` fact-sheet fields across the
      covered stations; if nothing scores Good+ at dawn again in 2026,
      say so plainly and point to the winter sunset-side pattern with the
      ≥30-min daylight-overlap definition explicit. Keep the August
      tables/prose as labeled history (re-verify quoted numbers against
      committed data before labeling, per the July-roundup precedent).
      Re-verify the La Push monthly minus-tide counts against the current
      sheet, and re-fetch the NPS Mora Road closure status at write time —
      scheduled Oct 15 construction end is not verified reopening (Sep 29
      precedent). Keep title/slug/date/gates; honest `updated:`.
- [ ] **Sea-glass timing guide — reconcile the 940/535 full-year framing**
      (Sep 30 §2a refill; maintenance). Target `best-time-sea-glass-hunting`;
      exact GSC Sep 29 read: 0 clicks / 11 impressions / pos 7.18; no page
      query rows revealed. Dated 2026-07-02, never updated. The hour-
      histogram paragraph presents "940 minus tides / 535 daylight (57%)"
      plus 6 AM / 5 PM rush-hour bins as full-year 2026 facts — the same
      Jul 3 snapshot provenance the summer-dawn explainer (`d580079`)
      reconciled to the explicit Jul 1–Dec 31 range (953/548). Recompute
      the coast totals and hour bins from current fact sheets with the
      range stated, or scope the paragraph as a dated snapshot — never
      silently keep old numbers as full-year facts. Re-verify the five-
      window king-season table, the Nov/Dec daylight-minus counts and the
      September "slump" claim (now passed → historical) against the current
      Port Orford sheet; the winter windows are still future but verify
      anyway. Do not duplicate or ship the owner-held minus-tide patch
      through this item. Keep title/slug/gates; honest `updated:`.
- [x] **Pacific Grove guide — daylight-at-low vs window-overlap
      distinction** (Sep 30 §2a refill; maintenance).
      **Done Sep 30 heartbeat (`b06865b`)**: full-range 82-window check,
      five after-sunset lows labeled in the top-eight table, next-Good and
      monthly counts verified, species updated. Isolated build + 56 tests
      + numerical/schema/33-link + desktop/mobile checks; held work excluded.
      Original brief: target
      `pacific-grove-tide-pools-2026`; exact GSC Sep 29 read: 0 clicks /
      51 impressions / pos 8.29; no page query rows revealed. Updated
      2026-08-30. The lead and the deepest-remaining FAQ call Dec 24's
      −1.83 ft low at 5:06 PM "the year's lowest remaining daylight tide";
      the current Monterey sheet gives that window 2:10–8:15 PM with 167
      daylight minutes, putting end of daylight ≈4:57 PM — the low itself
      is after sunset (recompute precisely at write time, don't trust this
      arithmetic). Distinguish modeled-window daylight overlap from
      daylight at the low across lead/FAQs/top-8 table, per the La Jolla
      `f55b540` precedent. Roll the passed-September framing ("September
      has six daylight windows" → historical), re-verify the Oct 25
      next-Good claim and the November-12 / December-14 daylight-minus
      counts against the current sheet. Keep title/slug/gates; honest
      `updated:`.

All three are demand-informed factual maintenance on exposed pages (same
class as the Sep 22 and Sep 27 refills), not new keyword pages and not
conversion experiments. Plain build + recompute-check at implementation;
do not touch the owner-held Haystack or minus-tide local changes.
<!-- operator-2026-09-30-refill:end -->

<!-- operator-2026-09-27-refill:start -->
- [x] **Summer-dawn explainer — reconcile the 940/535 "2026" totals and
      hour histogram provenance** (Sep 27 §2a refill; maintenance, not a
      new page). Target `why-summer-lowest-tides-happen-at-dawn-pacific`;
      **Done Sep 27 heartbeat (`d580079`):** current Jul 1–Dec 31 totals
      953/548 reconciled to the 13 missing early-July lows in `abd8f71`;
      all 18 hourly bins, six monthly rows and FAQs recomputed. Daylight
      overlap distinguished from daylight at low water; Seattle table
      explicitly counts modeled windows, not all predicted lows. Six July
      example rows retained as historical; title/slug/date/gates preserved.
      Isolated build + 56 tests + numeric/schema/36-link checks and desktop/
      mobile Finder-to-gate QA passed. See Sep 27 heartbeat journal.
      GSC Aug 28–Sep 25: 2 clicks / 108 impressions / pos 5.7; no page
      query rows revealed. Dated 2026-07-02, never updated. The lead, body
      and three FAQs present 940 minus tides / 535 daylight ("269 of 535
      between 3 and 9 AM", "56 at 6 AM", "51 at 5 PM") as full-year 2026
      totals across the 11 West Coast stations — the same Jul 3 snapshot
      provenance the owner-held minus-tide refresh reconciled to an
      explicit Jul 1–Dec 31 range with different totals (953/548 as of
      Sep 22). Reconcile provenance, recompute the whole hour histogram
      and every derived count/percentage from current fact sheets with an
      explicit stated range, and relabel — never silently keep old numbers
      as full-year facts. The winter FAQ's Seattle Nov/Dec counts and the
      Jul 14 −3.8 ft claim must be re-verified against current sheets and
      scoped historical where passed. Keep title/slug/date/gates; honest
      `updated:`. Physics explanation (declination, lunar day) is sound —
      this is numeric provenance maintenance only. Do not duplicate or
      ship the owner-held minus-tide patch through this item.
- [x] **July 11–14 roundup — retire "next comparable run is August 9–12"**
      (Sep 27 §2a refill; maintenance).
      **Done 2026-09-29 operator:** description (142 chars) and the July 19
      update block replaced with a Sep 29 update. August 9–12 numbers kept as
      history and re-verified against committed windows (PT −2.049 / Seattle
      −1.908 Aug 9; Newport −1.913 Aug 12 — match the quoted values).
      Remaining-2026 stated from complete committed window data with the
      ≥30-min daylight-overlap definition explicit: Seattle 2 qualifying
      windows left (Oct 5–6, positive, Skip), PT 3 (Oct 5–7); La Jolla Dec 25
      the sole remaining 90+ window across all 11 West Coast stations; OR
      ceiling Good (Port Orford 72, Dec 23), outer WA Fair (La Push 59);
      after-sunset-low claim scoped to each run's deepest days only (La Push
      Dec 21 / Port Orford Dec 22 lows are in daylight). 2026-08 month links
      replaced by La Jolla guide + national king-tide schedule + /beaches/,
      all resolving. Historical July tables/title/slug/FAQs/gates untouched.
      Build + verify-output + 56 tests green. Ship baseline: no GSC page row
      in today's pages-28 read; Sep 27 exact read 0 clicks / 21 impressions /
      pos 5.4. See 2026-09-29 journal. Original item: Target
      `west-coast-minus-tides-july-11-14-2026`; GSC Aug 28–Sep 25:
      0 clicks / 21 impressions / pos 5.4; no page query rows revealed.
      Updated 2026-07-19; its description AND its July 19 update block
      still say the next comparable West Coast minus tides land August
      9–12 with per-station depths — six weeks past. Mark the August run
      historical (re-verify its quoted numbers against committed data
      before labeling, per the tide-table-explainer precedent), state
      what actually remains in 2026 from current fact sheets with the
      ≥30-minute daylight-overlap definition stated explicitly, and fix
      the description (≤155 chars). Historical July tables stay. Keep
      title/slug/gates; this page is a dated event roundup, so framing is
      archival-plus-pointer, not a rewrite. Check internal month-page
      links still resolve (2026-08 pages exist; verify).
- [x] **East Coast explainer — scope the Bar Harbor "2026" totals and
      roll the passed near-term picks** (Sep 27 §2a refill; maintenance).
      **Done 2026-10-03 operator (`a0f99ae`):** all totals re-scoped to
      Jul 1–Dec 31 with the ≥30-min daylight-overlap definition stated;
      tables recomputed from 2026-10-03 fact sheets (LJ July daylight
      minus 10→12, BH July lows 36→35, West busiest hour 56→58 events);
      Dec 24 deepest-low row now distinguishes daylight at the low (BH
      4:41 PM low is after its window's daylight ends ~3:58 PM, LJ 3:47 PM
      is in daylight — Pacific Grove precedent); July 16/17 + Aug 15 picks
      labeled history, replaced with Oct 9/10 + Oct 25 (next-60d best);
      NOAA datums and all three NPS Acadia quotes re-verified live; species
      snapshot refreshed. Build + verify-output + 56 tests green; external
      links 200. See 2026-10-03 journal.
      Target `east-coast-tide-pooling-different`; GSC Aug 28–Sep 25:
      0 clicks / 17 impressions / pos 5.5; no page query rows revealed.
      Dated 2026-07-03, never updated. "90 minus tides / 52 daylight
      (58%)", "34 of 52 between 1 PM and 8 PM", monthly-count table,
      "deepest daylight lows of 2026" (−1.65 Bar Harbor / −1.88 La Jolla,
      both Dec 24) and the 57% West Coast share all trace to the Jul 3
      snapshot presented as full-year; recompute from current fact sheets
      with an explicit range label. The "Near-term" paragraph still
      recommends July 16/17 mornings and Saturday August 15 as future —
      replace with current upcoming Bar Harbor windows or mark historical.
      Re-verify the NPS Acadia tidepooling quotes and datum-table values
      at write time. Keep title/slug/gates and the semidiurnal-vs-mixed
      teaching structure intact.

All three are demand-informed factual maintenance on exposed, indexed pages
(same class as the Sep 22 refill), not new keyword pages and not conversion
experiments. Plain build + recompute-check at implementation; do not touch
the owner-held Haystack or minus-tide local changes.
<!-- operator-2026-09-27-refill:end -->

<!-- heartbeat-2026-09-22-refill:start -->
- [ ] **Minus-tide explainer — reconcile period, counts and daylight meaning**
      (Sep 22 maintenance refill; **implemented and verified locally Sep 22;
      publication pending**). Owner-requested SEO refresh reconciled all 13
      omitted early-July lows against the original Jul 3 snapshot, then
      corrected the lead, description, body, tables and FAQs. Title held.
      Build/lint/56 tests and desktop/mobile article → Finder → calendar gate
      passed. See `docs-internal/seo-refresh-2026-09-22/README.md` and its patch.
      Do not repeat implementation or ship through another assignment; this
      and Haystack remain separate local changes awaiting publication approval.
      Target `what-is-a-minus-tide`; exact GSC Aug 24–Sep 20: 2 clicks /
      179 impressions / position 5.93. Visible page-specific queries are only
      `what is a minus tide` (2 impressions / pos 2.5) and `negative low tide`
      (1 / pos 6); most page exposure is not disclosed at query level. Do not
      attribute the whole-site 11-impression head query to this page.
      The Jul 3 article calls 940 west-coast minus tides / 535 daylight windows
      a full-year 2026 total. Current fact sheets explicitly cover Jul 1–Dec 31
      and report 953 / 548; the Aug 2 note below predates both historical-window
      backfill and the Sep 7 range fix. Reconcile provenance, then recompute
      all coast totals, percentages and hour bins with the shared explicit
      range; label it as a partial-year dataset, never silently relabel old
      numbers as full-year facts. Distinguish ≥30-minute window/daylight overlap
      from the low itself occurring in daylight. Verify NOAA datum sources at
      write time. Update body, lead and FAQs consistently; preserve title,
      slug and gates. This is factual maintenance, not a conversion experiment.
- [x] **Tide-table explainer — retire the passed "still ahead" premise**
      (Sep 22 maintenance refill; ready now).
      **Done 2026-09-25 operator (fe4d5f4):** Aug 10–15 worked example kept
      and labeled historical (every row re-verified unchanged against current
      station data); "still ahead"/"left" overclaims retired; deepest
      remaining 2026 daylight-window low now correctly Dec 23 (−1.91 ft,
      60 daylight min), with Dec 24 (−2.118) / Nov 25 (−2.077) noted as
      deeper but ~2h after sunset (<20 daylight min); August aggregate
      recounted from committed data (32 lows below +1.0 ft / 17 windows
      ≥30 daylight min / 13 minus); July 15 deepest-low claim scoped to the
      Jul–Dec fact range. Title/slug/gates unchanged; updated 2026-09-25.
      Ship baseline (GSC Aug 24–Sep 20): 0 clicks / 48 impressions /
      pos 7.77 — factual maintenance, no experiment verdict promised.
      Original brief: Target `how-to-read-a-tide-table`;
      exact GSC Aug 24–Sep 20: 0 clicks / 48 impressions / position 7.77;
      page-specific query read returned no rows, not proof of zero demand.
      Updated Jul 27, it still calls Aug 12 the deepest low "still ahead" and
      the deepest daylight low "left" in 2026. Preserve the useful Aug 10–15
      worked example explicitly as historical; remove remaining-year/full-year
      overclaims. Recompute example/December comparison from current Newport
      facts with the documented date scope and daylight definition, checking
      body and FAQ values together. Keep title/slug/gates unchanged; a dated
      teaching example does not need replacement merely because it is past.
- [x] **Washington three-coast guide — remaining-season framing**
      (Sep 22 maintenance refill; ready now).
      **Done 2026-09-26 operator (c1da8e6):** lead/answer/description now
      frame the remaining season — La Push the only coast still in play,
      evening-only; complete 13-row remaining minus-tide window table
      (Sep 27 → Dec 23) script-checked for completeness against station
      data; Sep 9–12 marked historical and re-verified; Dec 21 noted as
      the only remaining low before sunset; deepest remaining Dec 23
      −1.97 ft, nothing left reaches Good at any WA station. NPS Mora
      closure re-fetched Sep 26, unchanged. Title/slug/gates unchanged.
      Ship baseline (GSC 28d, Sep 26 read): 1 click / 42 impressions /
      pos 6.1 — factual maintenance, no experiment verdict promised.
      Original brief: Target
      `best-tide-pools-washington-2026`; exact GSC Aug 24–Sep 20: 1 click /
      37 impressions / position 5.92. Only visible query is `how about october 4`
      (1 impression / pos 3), so this is exposed-page freshness evidence, not
      a new high-volume search cluster. The Sep 8 lead, FAQ and "remaining
      morning run" still promote Sep 9–12. Mark that run historical and lead
      with the actual remaining-season differences among La Push, Port Townsend
      and Seattle, recomputed from all three current station facts. Keep the
      comparison scope; do not duplicate Seattle's separately queued snippet
      or the recently shipped PT/Glass Beach charts. Recheck NPS access at write
      time; Mora closure does not automatically expire Oct 15. Preserve the
      existing title/slug/gates in this bounded body/description/FAQ refresh;
      do not add a title experiment to an under-floor surface.

All three are demand-informed maintenance, not newly uncovered keyword pages.
Use a plain build plus fact/math/format tests and rendered-output checks at
implementation; preserve historical evidence and the owner's Haystack hold.
<!-- heartbeat-2026-09-22-refill:end -->

- [x] **Glass Beach tide chart equity — refresh, not a new page** (added
      2026-09-21 refill).
      **Done 2026-09-22 operator:** new "Glass Beach tide chart: Port
      Townsend predictions, September 22 – October 31, 2026" H2 with the
      complete 40-date daily H/L table script-rendered from
      `daily_extremes_current_and_next_month` (fact sheet generated
      2026-09-22) and recompute-checked row-for-row, 0 mismatches. Framing
      is walk-timing (what the chart cannot answer: passability, daylight),
      NOT the Fort Worden guide's tide-pool framing — that guide is linked
      instead. Prose claims verified against committed window data: exactly
      4 of 40 dates have ≥30 min daylight overlap below +1 ft (Sep 22,
      Oct 5–7, matching the existing windows table); all 18 minus tides
      land 10:15 PM–5:48 AM; deepest −2.77 ft Oct 29 12:19 AM. Description
      updated to carry "tide chart" (145 chars); NO retitle, per the item's
      own preference after the PT-guide retitle closed unmeasurable.
      `updated: 2026-09-22`. Build + verify-output green (124 URLs), 56
      tests pass. Ship baseline (GSC 28d, Sep 21 read): cluster `glass
      beach port townsend tide chart` 18 impressions / pos 14.0 / 0 clicks;
      page indexed since Sep 13. Judge on cluster clicks + position landing
      on this page; the page's own prior verdict closed unmeasurable, so
      treat movement as observation, not a promised experiment readout.
      Original item: Cluster (GSC 28d): `glass beach port townsend
      tide chart` 18 impressions / pos 14.0 / 0 clicks, plus `glass beach
      tides` and `glass beach port townsend tide` 1 each — chart intent,
      but the page (`glass-beach-port-townsend-low-tide-2026`, INDEXED
      since Sep 13, title "Glass Beach Tides: Timing the Walk from North
      Beach in Port Townsend") has no chart and no chart/schedule H2.
      Target: inline current+next-month daily H/L chart for station
      9444900 script-rendered from `daily_extremes_current_and_next_month`
      (proven Fitzgerald/PT pattern) + explicit tide-chart H2. Do NOT
      duplicate the Fort Worden guide's chart framing — link it; the two
      pages already cross-link. A retitle is optional and if done is an
      experiment: record fresh page baselines at ship (§5); note the PT
      guide's retitle verdict closed unmeasurable, so prefer H2/content
      equity over another title bet.
- [ ] **Haystack Rock roll-forward — stalest indexed guide with real
      exposure** (added 2026-09-21 refill). GSC 28d: 2 clicks / 30
      impressions / pos 5.5 / 6.7% CTR. The guide (`haystack-rock-
      tidepool-windows-2026`, updated 2026-07-28) still leads with the
      PASSED "August 11–14 dawn run" as its four-mornings premise and
      description. §2e refresh: recompute remaining-2026 windows from the
      current Garibaldi fact sheet, rewrite lead/answer/description to
      the actual remaining season, keep Marine Garden rules sourced as-is
      (re-fetch official sources at write time), honest `updated:`.
      **Sep 21 owner-requested SEO refresh: implemented and validated
      locally; publication pending.** The working-tree article now covers
      all eight remaining minus-tide windows with daylight overlap and
      explicitly says every low itself is after sunset. Summer rows retained;
      stale monthly counts, FAQs and station-offset assurances corrected.
      Current exact baseline Aug 23–Sep 19: 2 clicks / 29 impressions /
      6.90% CTR / position 5.66; no visible query rows. Build, lint, 56 tests,
      metadata/schema, mobile/desktop and navigation checks passed. See
      `docs-internal/seo-refresh-2026-09-21/README.md` and exact patch.
      Do not duplicate this local edit or mark it shipped until deployment
      is authorized and live output verified.
- [x] **La Jolla remaining-dates verification pass** (added 2026-09-21
      refill). **Done 2026-09-28 operator (`0fcbf28`):** every listed
      date/height re-verified against the 2026-09-28 fact sheet — top-8
      table, December FAQs, Jan 21 2027 and July record-book claims all
      unchanged. Corrected November lows-below-+1ft 29 → 28, fixed the
      false "daylight minus tides return Oct 25" claim (first is Oct 11,
      −0.064 ft; Oct 25 is the first Good window, opening the Oct 25–29
      run), rolled the near-term section past Sep 27 (the "nothing above
      Fair in 60 days" claim is false from today — Thanksgiving Great
      windows are inside 60 days), moved the month link Sep → Oct, and
      refreshed the 60-day species log (197 obs, Hamann's aeolid 68).
      Build + 56 tests + five official-source 200s passed. Ship baseline
      exact GSC Aug 29–Sep 25: 0 clicks / 46 impressions / pos 6.07.
      Factual maintenance, no experiment verdict promised. See journal.
      **Sep 28 heartbeat correction (`f55b540`):** the retained figures
      28/25 are modeled Nov/Dec windows, not all raw lows (30/26).
      Column/note now explicit. Removed "everything left is daylight":
      eight of 34 remaining qualifying minus windows have an after-sunset
      low, including Nov 26 and Dec 26 in the top-eight table. Corrected
      Dec 26's daylight-before-low wording, September-all-past claim and
      modeled-window/access conflation. All table values and operator
      corrections retained. Isolated build, 56 tests, complete-range and
      browser checks passed. See heartbeat journal for baseline/release.
      Original item: GSC 28d: 1 click / 44 impressions / pos 5.7; updated
      Aug 18. Its ranked "best remaining 2026 dates" begin at Sep 27 —
      about to be passed. After Sep 27, re-verify every listed date/
      height against the current fact sheet, drop or re-mark passed
      dates as historical, refresh the December-run framing. Smaller
      than Haystack; schedule after it (writable from Sep 28).
- [x] **Port Townsend tide chart equity — refresh, not a new page** (added
      2026-09-19 demand refill).
      **Done 2026-09-20 operator (5c96392):** inline Sep 20–Oct 31 daily
      H/L chart (42 rows / 156 extremes) script-rendered from
      `daily_extremes_current_and_next_month` and recompute-checked 0
      mismatches; explicit tide chart / low tide schedule H2; Glass Beach
      guide chart pointer (link-only). Retitle SHIPPED as an experiment:
      "Port Townsend Tide Chart 2026: Low Tide Schedule & Tide Pools at
      Fort Worden and North Beach" — baselines at ship (GSC 28d): guide
      page no row returned (Sep 15 read 0 clicks / 9 impr / pos 4.56),
      station page 11 / 464 / 10.6, cluster ~55 impressions pos 20–42
      with ~0 clicks. Judge on cluster clicks + position landing on the
      guide, ~Nov 8 earliest (§5 floor); attribution shared with the
      Sep 18 refresh package. Next chart roll ~Nov 1 alongside
      Fitzgerald/Puget. Original item: Cluster (GSC 28d, query→page): `port
      townsend tides` 17 impressions / pos 30.6, `tide schedule port
      townsend` 5 / 22.2, `tides port townsend` 4 / 35.3, `tides port
      townsend wa` 4 / 31.0, `tide chart for port townsend` 3 / 26.3,
      `port townsend tide table(s)` 7 across variants / pos 20–30, plus
      today/tomorrow and ~10 more 1–2-impression variants — ~55
      impressions, ~0 clicks, nearly ALL landing on the station page
      `/beaches/wa/port-townsend-wa/` at pos 20–42, not the guide. Also
      `glass beach port townsend tide chart` 12 / 16.3 lands 8-of-12 on
      the station page rather than the Glass Beach guide. Target: existing
      `port-townsend-fort-worden-tide-pools-2026` — add an inline
      current+next-month daily H/L chart section script-rendered from
      `daily_extremes_current_and_next_month` (the proven Fitzgerald
      Sep 17 pattern), explicit tide-table/schedule H2 phrasing, and a
      chart pointer from the Glass Beach guide. Weigh a "Tide Chart" title
      element (Fitzgerald/Puget precedent); a retitle is an experiment —
      record the guide's fresh GSC baseline at ship (§5). Do not duplicate
      the Puget Sound chart page's Puget-wide framing; link it. Station
      page baseline: 11 clicks / 444 impressions / pos 10.6 (28d).
      **Sep 20 heartbeat measurement correction (§5):** exact guide-page
      read for Aug 22–Sep 18 returns 0 clicks / 9 impressions / position
      5.22. Its own rate is 9/28 = 0.32 impressions/day, so even all guide
      queries need ~311 days to reach 100; the intended narrower cluster
      cannot be credited with unrelated station-page impressions. Close
      the standalone retitle verdict as **unmeasurable at current traffic**,
      superseding the Nov 8 forecast, not as a loss. Keep today's useful
      free chart and title unchanged; monitor normal discovery without
      promising a causal title result or repeatedly extending the verdict.
- [x] **Seattle "low tides 2026" schedule intent on the Constellation
      guide — description/answer-box equity, NO retitle** (added
      2026-09-19 demand refill).
      **Done 2026-09-23 operator (80656d8):** description rewritten to
      answer the schedule query in 152 chars — season close Sep 8–10,
      every remaining 2026 minus tide after dark, return ladder Feb 15,
      2027 → Exceptional Apr 10–11; answer box gains the same night-only
      clause. NO retitle, no gate changes, honest `updated: 2026-09-23`.
      All figures re-verified against the 2026-09-23 fact sheet and
      committed station windows data (zero daylight minus tides remain
      in 2026; only Oct 5 +0.10 / Oct 6 +0.51 daylight windows left; all
      50 remaining minus-tide windows are night events; Feb 15 −0.473 ft
      5:52 PM; Apr 10/11 −1.92/−1.80 ft, scores 94/92). Ship baseline
      (GSC final, Aug 24–Sep 21, page-filtered): cluster `seattle low
      tides 2026` 0/28/pos 6.8, `seattle low tide 2026` 0/8/6.5, `low
      tides seattle 2026` 0/5/7.6, `lowest tide seattle 2026` 0/2/5.0,
      `lowest tide(s) of the year 2026` 0/5/pos 2.3–7.5 — ~48
      impressions / 0 clicks; page total 15 clicks / 478 impressions /
      pos 6.3. Judge on cluster clicks + position after recrawl; this
      edit joins the Sep 8 retitle + Sep 15 H2 package for attribution.
      Original item: Cluster: `seattle low tides 2026` 28
      impressions / pos 6.3 / 0 clicks, `seattle low tide 2026` 9 / 6.8,
      `low tides seattle 2026` 5 / 7.8, `lowest tide seattle 2026` 3 /
      5.0, plus `lowest tide(s) of the year 2026` 5 / pos 2–8 — ~50
      impressions, all landing on
      `seattle-alki-constellation-park-tide-pools-2026`, 0 clicks. The
      page ranks but its snippet sells a park guide while the searcher
      wants the 2026 date schedule — and the honest schedule answer is
      that Seattle's 2026 daylight minus-tide season ended Sep 10 (verified
      zero daylight minus tides after Sep 10 through year-end, per the
      Sep 8 refresh): make the remaining-2026 (night lows only) status and
      the 2027 return ladder (Feb 15 → Apr 10–11) visible in the meta
      description and answer box, recomputed from current fact sheets at
      write time. HARD constraint: no retitle and no gate changes — the
      Sep 8 retitle readout (~Oct 1) and the Sep 15 at-a-glance H2 already
      share this surface; any new edit joins that package for attribution
      (§5). Record cluster baseline at ship; judge on cluster clicks +
      position, not CTR.
- [x] **Puget Sound chart page: roll both station charts September →
      October** (added 2026-09-19 demand refill; writable now). Cluster:
      `puget sound tide chart 2026` 17 impressions / pos 11.2 / 1 click;
      page `puget-sound-low-tide-calendar-2026` 4 clicks / 248
      impressions / pos 6.0 (GSC 28d, 2026-09-19). Both its daily H/L
      chart sections cover remaining-September only and go stale Oct 1
      (standing backlog note). Mirror the owner's Sep 17 Fitzgerald roll:
      regenerate Seattle + Port Townsend sections from
      `daily_extremes_current_and_next_month` (current month remainder +
      full October), script-rendered and recompute-checked row-for-row
      against fact sheets; honest `updated:`; title, slug and gates
      unchanged. Cross-link the Port Townsend guide's inline chart if the
      PT equity item ships first.
      **Done Sep 19 heartbeat:** both charts now run Sep 9–Oct 31,
      retaining all 44 earlier September rows and adding 62 October rows
      from the fact sheets (106 rows / 402 extremes verified). Current
      planning range is Sep 19 onward; old rows are explicitly historical.
      Passed season-close lead/FAQ corrected; daylight overlap separated
      from daylight at the low and access; July–December Seattle count
      repaired 128 → 126 (53/126 ≈42%). Historical tables, title, slug,
      publish date and gate preserved. `updated: 2026-09-19`. Build,
      56 tests, 203 content checks, 14 linked routes and mobile gate QA
      passed. This maintenance joins the Sep 9 package for attribution,
      not a new retitle or conversion experiment. Exact GSC Aug 20–Sep 16:
      page 4 clicks / 248 impressions / 6.03; exact query on this page
      1 / 6 / 10.17 (property-wide query 1 / 17 / 11.24 differs).
      Preserve the Oct 7 package checkpoint subject to §5; query-only
      rate is too small for a standalone verdict. Next chart roll ~Nov 1.
- [x] **Oregon minus-tide calendar: retire the passed September lead —
      first ready-now refresh.** Added Sep 15 heartbeat. Target existing
      `oregon-coast-minus-tide-calendar-2026`, not a new page. Exact GSC
      Aug 17–Sep 13: `minus tides oregon 2026` 8 impressions / pos 7.88,
      `negative tides oregon coast 2026` 5 / 8.60, both 0 clicks, both
      landing on this guide. Page: 11 clicks / 366 impressions / pos 6.44;
      PostHog production Regular: 13 pageviews in the seven days to Sep 15
      17:15:33Z. Its answer box and first FAQ still say Sep 9–12 is "still
      ahead"; the weekend FAQ also presents Sep 12 as a future option.
      Roll the lead/FAQs/weekend section to remaining dates from current
      fact sheets, preserve passed runs and honest computation stamps as
      history, and separate daylight-window overlap from daylight at low
      water. Keep the established title, slug and gates. Recheck cited park
      guidance at write time; do not add shellfish/clam advice from stray
      search terms. Exact URL inspection Sep 15: indexed, last crawl Sep 6.
      **Done Sep 17 heartbeat:** lead/FAQs/weekend prose now distinguish
      passed mornings from October/December windows. Recomputed the complete
      July–December totals (206, not 198) and Exceptional count (15, not 13);
      retained all historical event tables and computation stamps. Clarified
      daylight overlap versus daylight at low water, removed the false
      coast-wide best-remaining-weekend claim and all-dates-in-ICS promise,
      and linked September/October full charts. Title, slug, publish date
      and gates unchanged. Current facts, 212 content checks, 44 build tests,
      27 internal routes, five official sources and 375px QA passed.
      Baseline: 13 Regular production pageviews/7d; exact GSC Aug 18–Sep 14
      14 clicks / 369 impressions / position 6.37. Freshness maintenance,
      not a new experiment. Roll the September 27 pointer after that date.

- [x] **Port Townsend / North Beach: post-Labor-Day refresh and access
      distinction.** **Done 2026-09-18 (dce21e3):** lead/description/FAQs/
      closing rolled to a season-close summary; complete remaining-2026 set
      (four Skip windows) recompute-checked 4/4; Labor Day + July tables
      kept as history; new North Beach county-park H2 with quoted Jefferson
      County sourcing; "tide is your only clock" replaced with verified
      state-park day-use hours; "deepest of year" scoped to Jul 1 dataset
      start; species re-ranked to current 60-day log. Title/slug/gates
      unchanged. Original item:
      **Port Townsend / North Beach: post-Labor-Day refresh and access
      distinction.** Added Sep 15 heartbeat. Target existing
      `port-townsend-fort-worden-tide-pools-2026`. Exact GSC Aug 17–Sep 13:
      `north beach port townsend tides` 7 impressions / pos 10.43 / 0 clicks
      currently lands on the station page, not this guide; `port townsend
      tide pools` 2 / 1.0 / 1 click also lands there. The guide itself has
      0 clicks / 9 impressions / pos 4.56 and 0 production Regular
      pageviews/7d; do not claim those station clicks as article traffic.
      Replace the still-upcoming Sep 5–10/Labor Day lead, FAQs and closing
      with a current fact-sheet-based season summary. Preserve the run as
      history; verify any "first/only/next" statement against the complete
      relevant range. Add a clear North Beach section distinguishing its
      county access from Fort Worden/Point Wilson, with current official
      sources. Remove the unsupported "tide is your only clock" / no-gate
      implication unless explicitly verified. Preserve the Glass Beach link
      and do not infer route clearance from the station window. Keep title,
      slug and gate. Sep 15 URL inspection: indexed, last crawl Jul 8.

- [x] **La Push / Olympic tide chart: current dates without reopening
      Rialto.** Added Sep 15 heartbeat. Target existing
      `la-push-second-beach-tide-pools-2026`. Exact GSC Aug 17–Sep 13:
      `olympic tide chart` 2 impressions / pos 9.0 / 0 clicks and `la push
      tide chart` 4 / 27.25 / 0 clicks land on the archived La Push August
      month page, not this guide. Tiny demand; no retitle or new page is
      justified. Guide: no GSC page row returned; 3 production Regular
      pageviews/7d. Its description, answer box and rest-of-2026 FAQ still
      sell Sep 9–12 as future mornings. Roll those surfaces and dated prose
      to remaining fact-sheet dates, preserving old tables as history.
      Add a concise, explicitly station-specific chart-finding section
      linking existing current-month/full H/L tables; no duplicated chart
      code is needed. Re-fetch NPS conditions and trail/access sources at
      write time. The Sep 15 conditions check still closes Mora Road beyond
      the campground July 8–Oct 15; do not promise reopening on that date or
      equate La Push station tides with certified route access. Sep 15 URL
      inspection: Discovered–currently not indexed, never crawled. This is
      factual maintenance, not a conversion pass; keep crawl follow-up in
      the Sep 21 weekly check and do not re-add already-shipped inbound links.
      **Done Sep 18 heartbeat:** retired the passed-morning lead, description
      and FAQs; added a seven-date Sep–Dec comparison and links to the full
      September/October station charts. All three historical tables and their
      computation stamps retained unchanged. Separated daylight overlap from
      low-time daylight (Dec 21 is the narrow exception), scoped the historical
      depth ranking to Jul–Dec, and removed route-clearance/arrival implications.
      Current NPS closure is beyond Mora Campground, not a verified October
      reopening; trail lengths, parking fee and brief official safety quotes
      reverified. Species snapshot updated. Title, slug, publish date and gate
      unchanged. Build: 56 tests, 124 sitemap routes; 283 content/source checks,
      25 table rows, 11 internal links, seven official sources and 375px QA pass.
      Baseline: 2 Regular production pageviews/7d; exact GSC Aug 19–Sep 15
      returns no guide page row. No experiment or indexing-success claim.

- [x] **Print-friendly view of the national king-tide schedule — refresh,
      not a new page** (added 2026-09-14 demand refill). Cluster: `king
      tides 2026 2027 predictions pdf` 21 impressions / pos 8.6 / 0 clicks,
      plus `king tides 2026-2027` 10 / 8.2 (GSC 28d, 2026-09-14). Target:
      `king-tides-2026-2027-dates`. The "pdf" modifier recurs (also queued
      Sep 11, deferred as optional); serve it with a print stylesheet
      (@media print: hide nav/gates/tools, keep the three monthly tables
      and the Oct–Mar low-window table) and a visible "print this
      schedule" line. NEVER claim a downloadable PDF that doesn't exist.
      Baseline before change: 47 clicks / 2,259 impressions / pos 6.9
      (GSC 28d pages, 2026-09-14). Code change → PIPELINE_REFRESH build.
      **Done Sep 14 heartbeat:** visible print button and scoped print CSS;
      all five tables (53 data rows), context, FAQs and sources retained.
      Navigation, gates, forms and related-tools blocks stay off the printout.
      Letter/A4 eight-page previews visually checked; native Chrome print
      dialog opens; 375px screen view fits. This uses the browser's Save as
      PDF option, not a hosted PDF download. No article numbers, metadata or
      today's operator links changed. Fresh-NOAA and production-input builds,
      30 fact tests and the extended output gate passed. Exact page+PDF-query
      read at the heartbeat: 19 impressions / 8.63 / 0 clicks over Aug 15–Sep 12;
      do not mix this with the operator's broader query-only count above.
- [x] 2026-09-17 **Fitzgerald monthly tide chart rolled forward** (owner
      request): chart section now covers Sep 17–Oct 31 from the new
      `daily_extremes_current_and_next_month` fact field (facts.mjs +
      facts.test.mjs); December daylight-minus count corrected 15 → 14 after
      the 09-16 validity fix (remaining total 39 → 38). Next roll: ~Nov 1
      (drop October, add November) — the fact field makes that a script job.
      Original item:
      **Fitzgerald monthly tide chart: roll September forward to October**
      (added 2026-09-14 demand refill; writable from late September).
      Cluster: `fitzgerald marine reserve tide chart` 230 impressions /
      pos 9.0 / 3 clicks + `tide schedule` 14 / 9.1 + `tide table` 7 /
      15.3 (GSC 28d, 2026-09-14) — the property's largest non-king
      cluster. Target: `fitzgerald-marine-reserve-tide-pooling-2026`, whose
      complete-extremes chart section is titled "September 2026" and goes
      stale Oct 1. Note: fact sheets carry monthly *summaries* only; the
      daily H/L rows need a facts.mjs extension (per-day extremes for the
      current month) so every number stays traceable to docs-internal/facts
      — do that extension as part of this item, extend verify/tests if the
      surface warrants, and update `updated:` honestly (real data change).
- [x] 2026-09-15: **Constellation Park query equity DONE** (459f166).
      Shipped exactly as specced: "Constellation Park at a glance" H2
      (station 9447130, access point/address, Aquarium below-2-ft and
      eelgrass thresholds, cobble-footing quote, parking/restrooms — all
      from claims already cited on the page) placed directly after the
      answer box, plus descriptive-anchor inbound links ("Constellation
      Park tide pools") from the Puget Sound calendar and WA king-tides
      guide (link-only edits, no `updated:` bump there). NO retitle, per
      spec. Side-fix in the same file: rolled the stale Sep 8-10
      season-close lead/FAQ to past tense (real change → `updated:`
      2026-09-15); every restated number verified against committed
      predictions (zero daylight minus tides after Sep 10 2026; Feb 15
      2027 −0.47 ft 5:52 PM; Apr 10–11 2027 −1.92/−1.80 ft). Judge on
      GSC position for the cluster (baseline 19 impr / pos 9.8 / 0 clicks
      28d on 2026-09-14), not CTR; §5 minimum-sample applies — the Sep 8
      retitle experiment readout (~10-01) now shares this surface with
      today's change, so attribute cluster movement to the package, not
      either edit alone.
      Original item (added 2026-09-14 demand refill): cluster
      `constellation park tide pools` 19 impressions / pos 9.8 / 0 clicks
      (28d; 26 / 10.1 over 90d) + `constellation park low tide` 6 / 8.0 /
      1 click; descriptive-anchor inbound links + at-a-glance H2 so the
      page answers the park-named query directly.

- [x] 2026-09-12: **Glass Beach (Port Townsend) low-tide access guide —
      LAUNCHED** (content/articles/glass-beach-port-townsend-low-tide-2026.md,
      commit a38def5). Cluster: `glass beach port townsend tide chart`
      10 impressions / pos 17.3 and `glass beach tides` 1 / pos 10.0
      (GSC 28d, 2026-09-11). Category is **beachcombing**, not
      station-guides as sketched here: getStationGuide() resolves the
      station's guide by `category === "station-guides"` and a second PT
      entry would have contended with the Fort Worden guide for that slot;
      the station calendar gate still renders via `station:` frontmatter.
      **Sep 12 heartbeat correction, 68cad44:** the four Sep 22/Oct 5–7
      rows have ≥30 minutes of daylight overlap, not four verified
      opportunities to complete the Glass Beach walk. Oct 5's low is
      before sunrise. Nov–Dec have zero qualifying windows, not an
      established beach closure. The five king-season lows are a
      depth-ranked subset; Mar 15's 270 minutes are not the first fully
      daylight window or a walking-duration guarantee. Removed the
      unsupported +1-ft route cutoff, turnaround and reopening claims.
      Jefferson County supports the public-access description; the
      Spokesman-Review (2017) and Beachcombing Magazine (2020) support
      explicitly historical route context, not today's access conditions.
      PDN/Leader sources and unverified detailed history removed after
      this run could not fetch them. All four retained source links 200.
      Both inbound guide links now distinguish predictions from access;
      their nav-only updated dates remain unchanged.
      **Performance verdict CLOSED — unmeasurable at current traffic:**
      baseline cluster 11 impressions / 0 clicks / pos ~17 (28d) gives
      11/28 = 0.39 impressions/day; 100-impression floor ≈255 days,
      beyond §5's 60-day limit. Do not start/extend an Oct 12 conversion
      or position experiment. Keep the free page and check discovery /
      indexing in the normal weekly review (next Sep 14).
- [x] **"King tides 2026" schedule intent on the national page — refresh,
      not a new page** (added 2026-09-11 demand refill). Cluster: `king
      tides 2026` 81 impressions / pos 9.6 / 0 clicks, `king tides 2026
      predictions` 20 / 8.1, `king tides 2026 2027 predictions pdf`
      16 / 8.8, `king tide 2026` 15 / 14.3, plus schedule variants —
      ~140 impressions (GSC 28d, 2026-09-11). Target:
      `king-tides-2026-2027-dates`. The page answers "2026 & 2027 coast by
      coast" but has no month-by-month late-2026 schedule a bare-"2026"
      searcher can land on. Add an Oct/Nov/Dec 2026 per-station schedule
      section from the fact sheets, and consider a print-friendly view
      (print CSS) to serve the recurring "pdf" modifier — never claim a
      downloadable PDF that doesn't exist. Title already carries 2026; keep
      slug. Record baselines before the change (39 clicks / 1,829
      impressions / pos 6.9, GSC 28d pages).
      **Done 2026-09-11, 36aebb1:** 36 Oct/Nov/Dec monthly high-tide
      peaks across all 12 stations, generated from new monthly
      `highest_tide` facts using complete high predictions (no daylight
      filter). 12 new regression tests cover 72 monthly maxima. Updated
      title/description, retained slug/date/gates, corrected the low-table
      daylight-overlap definition and Newport/Bar Harbor after-sunset
      claims. Access and flooding kept separate. No new PDF or print-view
      promise; print CSS was optional and not added. Search readout below.
- [x] **Oregon king tides: carry the 2026 half of the season in the
      title — refresh, not a new page** (added 2026-09-11 demand refill).
      Cluster: `king tides oregon coast 2027` 17 / 7.5 and `king tides
      oregon 2026 predictions` 2 / 12.5 (GSC 28d, 2026-09-11). Target:
      `king-tides-oregon-2027`. Title says 2027 only, but the season's
      first highs land Nov–Dec 2026 and WA's equivalent page — titled
      "King Tides Washington 2026 & 2027" — now draws the property's
      single largest query, `king tides washington 2026`, at 198
      impressions / pos 7.3. Mirror that proven pattern: retitle to
      "King Tides Oregon Coast 2026 & 2027" and make the late-2026 dates
      explicit in the lead. Small-n today but seasonally rising into
      October. Retitle = experiment: record baseline in JOURNAL on the day
      it ships (§5 minimum-sample rule applies).
      **Sep 11 carryover:** apply the national guide's daylight-overlap
      distinction here too: the selected Port Orford Dec 24 low is at
      6:14 PM with 69 daylight minutes elsewhere in the window, not a
      low occurring in daylight. Recompute every title/description/table
      claim from current facts during this same queued refresh.
      **Done Sep 13 heartbeat, fd7f62d — discoverability and factual refresh.**
      Title now carries both years; original slug and Sep 2 publication
      date retained, updated Sep 13. Official project photo series verified
      on oregonkingtides.net: Nov 23–27 / Dec 22–26, 2026 and Jan 20–24,
      2027, distinct from four NOAA peak-high rows and twenty qualifying
      low-window rows. Corrected after-sunset labeling (19/20; Port Orford
      Jan 21 is the exception), unsupported access/arrival claims and
      calendar promises. Added a contextual inbound path from the top-5
      click-earning agate guide; strengthened the national guide's existing
      link. Nav-only source dates unchanged. Shared guide attribution now
      specifies tide heights/times, not every date/number on the page.
      **Do not start the proposed retitle/conversion experiment:** exact
      GSC inspection Sep 13 reports Discovered – currently not indexed,
      no last crawl. Query+page data for Aug 14–Sep 11 sends all seven
      revealed Oregon king-tide queries (137 impressions / 1 click) to
      the NATIONAL guide, not this regional URL; the Oregon minus-tide
      calendar's 9 clicks are a different page. First measure discovery /
      crawl status in the normal weekly review. Indexing success and any
      search uplift remain unverified; the page has no established target
      query rate from which to forecast a 100-impression verdict date.
- [x] 2026-07-04: Weekly regional roundup format LAUNCHED — inaugural instance
      is the time-sensitive West Coast Jul 11–14 run
      (content/articles/west-coast-minus-tides-july-11-14-2026.md), triggered by
      priority (b) (coast-wide 90+ within 14 days). Recurring going forward:
      refresh weekly with the highest-scoring upcoming region; doubles as the
      future newsletter body.
- [x] 2026-07-05: Monterey / Pacific Grove station guide LAUNCHED
      (content/articles/pacific-grove-tide-pools-2026.md) — covers Point Pinos,
      Asilomar, Lovers Point; dawn/dusk split; 3 no-take MPAs verified via CDFW.
- [x] 2026-07-07: Port Townsend / Fort Worden station guide LAUNCHED
      (content/articles/port-townsend-fort-worden-tide-pools-2026.md) — NOAA
      9444900; timed to the Jul 11–16 Exceptional run (Sat/Sun 100, Mon/Tue
      −3.48 ft year-deepest); Discover Pass + Fort Worden access via parks.wa.gov,
      etiquette via NPS, gumboot-chiton claim web-verified. First of the WA
      station guides toward the "Best tide pools in WA" hub.
- [x] 2026-07-09: La Push station guide LAUNCHED
      (content/articles/la-push-second-beach-tide-pools-2026.md) — NOAA 9442396,
      timed to the Jul 12–17 Exceptional run (deepest daylight low of the year
      −3.00 ft Tue Jul 14). PIVOTED the on-the-ground focus to **Second Beach**
      (0.7-mi trail off La Push Road, open) because **Rialto Beach /
      Hole-in-the-Wall is CLOSED via Mora Road Jul 8–Oct 15, 2026** (NPS
      construction; verbatim quote from the nps.gov/olym conditions page, verified
      at write time). Article leads with a cited closure advisory so the
      "hole in the wall rialto beach low tide" searcher gets the fact they need.
      2nd WA station guide toward the "Best tide pools in WA" hub (needs ≥3; next
      WA guide is Seattle/Alki). See reliability note below to revisit after the
      closure lifts.
- [x] 2026-07-12: Seattle / Alki + Constellation Park station guide LAUNCHED
      (content/articles/seattle-alki-constellation-park-tide-pools-2026.md) —
      NOAA 9447130, timed to the Jul 12–16 Exceptional run (year-deepest daylight
      low −3.80 ft Tue Jul 14). Constellation Park access + "below 2 ft / eelgrass
      below 1 ft" best-tide-level cited to the Seattle Aquarium one-pager; Beach
      Naturalist program (Lincoln Park Jul 13) and marine reserve cited. Led on
      the Puget Sound midday-lows differentiator vs the outer-coast dawn lows.
      **3rd WA station guide → the "Best tide pools in WA" hub is now unlockable.**
- [x] 2026-07-16: Charleston / Sunset Bay + Cape Arago station guide LAUNCHED
      (content/articles/sunset-bay-cape-arago-tide-pools-2026.md) — NOAA 9432780,
      published on the day of the year's only remaining Exceptional window
      (−2.00 ft, 8:22 AM, score 90). Angles: deepest-vs-usable (Dec 24 −2.05 ft
      lands after dark), Aug 11–14 last dawn run, 8-of-10 iNat species are sea
      slugs. Parks quotes verbatim from stateparks.oregon.gov; North Cove
      seal-pup closure (Mar 1–Jun 30, reopened Jul 1) and Simpson Reef NWR
      access rules cited. 2nd OR station guide (with Haystack Rock).
- [x] 2026-07-17: Newport / Yaquina Head + Otter Rock station guide LAUNCHED
      (content/articles/yaquina-head-otter-rock-tide-pools-2026.md) — NOAA
      9435380, published on the month's best window (−1.66 ft, 9:15 AM,
      score 88, the year's only fully-daylight deep window). Angles: Aug 12 vs
      Dec 23 deepest-low photo finish (0.003 ft), Yaquina Head 8 AM gate math
      vs Otter Rock dawn access, all-10-nudibranch iNat top ten. BLM +
      state parks + ODFW marine reserve claims quoted verbatim. 3rd OR station
      guide — **OR hub now unlockable (earliest 07-19 per velocity cap).**
- [x] 2026-07-14: **"Best Tide Pools in Washington 2026" hub LAUNCHED**
      (content/articles/best-tide-pools-washington-2026.md, regional-calendars) —
      groups the 3 WA station guides (Port Townsend + La Push + Seattle) around the
      Jul 14–17 year-deepest run and the propagation lag that staggers the same low
      ~4h from La Push (−3.00 ft, 7:15 AM) to Seattle (−3.80 ft, 11:20 AM). NPS
      Rialto/Mora closure re-verified verbatim; routes to Second Beach. First
      state hub; pattern proven.
- [x] 2026-07-15: **"Best Tide Pools in California 2026" hub LAUNCHED**
      (content/articles/best-tide-pools-california-2026.md, regional-calendars)
      — groups the 5 CA guides across 4 stations around the upside-down-calendar
      angle: year-deepest daylight lows at ALL FOUR stations land Christmas Eve
      Dec 24 (−1.83 to −1.90 ft, afternoon), vs dawn minus tides in July; plus
      the south→north ~80-min lag and the Cabrillo/Fitzgerald gate flip.
      featuredRoundup on /beaches/ca/ through Jul 17. Second state hub.
- [x] 2026-07-19: **"Best Tide Pools in Oregon 2026" hub LAUNCHED**
      (content/articles/best-tide-pools-oregon-2026.md, regional-calendars) —
      groups the 3 OR guides (Haystack Rock + Newport + Charleston) around the
      Aug 11-14 last-deep-dawn-run (all four OR stations peak Aug 12,
      south→north lag 45 min) and the king-season depth staircase (−2.21 ft
      Port Orford → −1.66 ft Garibaldi) whose summer/winter crossover lands at
      Newport by 0.003 ft. featuredRoundup on /beaches/or/ through Aug 14.
      Third state hub; ME still needs ≥2 more guides (only Acadia). Port
      Orford is now the only OR station without a guide — noted in the hub.
- [x] 2026-07-21: **Port Orford station guide LAUNCHED — OR set complete (4/4)**
      (content/articles/port-orford-tide-pools-2026.md) — NOAA 9431647, the
      inversion station: winter beats summer by 0.47 ft (−2.21 ft Dec 24 vs
      −1.74 ft Aug 12, Oregon's biggest margin), Jan 21 2027 is the coast's
      only Great-band king window, Aug 11–14 last dawn run. Redfish Rocks
      no-take + Battle Rock/Tseriadun/Paradise Point access quoted verbatim
      from verified sources. Species section honestly frames the 2-observation
      iNat record as an under-observed shore. OR hub link updated.
- [x] 2026-08-01: August monthly-calendar batch DONE (commit ad32a5b) —
      "2026-09" added to PUBLISHED_MONTHS; gate passed via GSC (month pages
      indexed + clicking; Bing site: is captcha-walled to fetches now, GSC is
      the better signal anyway). 12 pages live, IndexNow 108 URLs HTTP 200.
      Next rollover: 2026-10 on Sep 1, same GSC gate. DONE 2026-08-31 (one
      day early, in the owner review pass — gate was already judged passed
      08-30; PUBLISHED_MONTHS moved to src/lib/published-months.json, the
      shared source of truth). Next rollover: 2026-11 on Oct 1.
- [x] 2026-07-26: "Sneaker waves explained" LAUNCHED
      (content/articles/what-is-a-sneaker-wave.md, tide-basics) — NWS/Oregon
      State Parks/NPS safety strictly verbatim-quoted (re-verified at write
      time); causes section from Li et al. 2023 (NHESS) + OSU release
      (infragravity waves, far-off storms, the 20-second spacing signal);
      tied to tide math via the dawn/dusk histogram (115 of 414 daylight
      minus tides in the 5–7 AM hours) and the Aug 12 outer-coast table.
      Beach Hazards Statement product specifics CUT (no clean official
      definition page verifiable) — kept a neutral weather.gov pointer.
- [x] 2026-09-02 **King tides 2027** — `king tides 2027` (25 impr, pos 7.4),
      `king tides 2026 2027` (43, 6.7), `king tides 2026` (38, 8.3): retitled
      the existing guide to carry both years explicitly and folded the
      12-station season table into it (the `/king-tides/2026-2027/` hub is now a
      301 to the guide — it had 1 click at pos 11.9 and was cannibalizing).
- [x] 2026-09-02 **King tides Oregon 2027** — `king tides oregon 2027` (22, 7.2),
      `king tides 2027 oregon coast` (19, 6.9), `oregon king tides 2027` (9,
      8.8), `king tides oregon coast 2027` (9, 7.2; the cluster's only click):
      `/guides/king-tides-oregon-2027/`, highs + daylight lows at all four OR
      stations, featured on the OR hub through 12-25.
- [x] 2026-09-04 **King tides Washington 2026/27** LAUNCHED
      (`/guides/king-tides-washington-2027/`) — targeted `king tides
      washington 2026` (51 impr, pos 6.6, 1 click, biggest revealed query).
      Highs + king-season daylight lows at all three WA stations from fact
      sheets; the honest "Puget Sound's deep lows are at night" half (Seattle
      + PT: zero daylight windows Nov-Dec) with La Push as the winter
      exception; WA King Tides Program (Washington Sea Grant / MyCoast)
      verified at write time. Featured on /beaches/wa/ through 12-28; linked
      from the national guide's Seattle section.
- [x] 2026-09-06 **"Best time to go tide pooling" LAUNCHED** (5cc8321,
      `/guides/best-time-to-go-tide-pooling/`, tide-basics) — answer-first
      page for the seven-query cluster at pos 51-62 that had been matching
      how-low-does-the-tide-need-to-be. Hour histogram (548 daylight minus
      windows Jul–Dec, 44% at 4–8 AM vs 33% at 2–6 PM, scope corrected in
      0070618 after excluding 11 June 30 backfill windows) plus the monthly
      AM-share flip table (93% Jul → 2% Oct → 0% Nov/Dec; the lone Oct AM
      window is Port Townsend Oct 5) computed 2026-09-06 from data-json;
      Puget Sound midday + East Coast semidiurnal exceptions; all-four-CA
      Christmas Eve fact; NPS Acadia 1.5-hour quote re-verified at write
      time. Judge on GSC position for the cluster ~10-06. NOTE: monthly
      table is Jul–Dec 2026 — roll or re-frame at the 2027 January refresh.
      Original spec: time of year by coast, time of day, arrive-an-hour-early
      rule. Slug: best-time-to-go-tide-pooling.
- [x] 2026-09-05 **Fitzgerald "tide chart" refresh DONE** — by refresh day the
      cluster had grown to the property's biggest flywheel target (~79 impr:
      `fitzgerald marine reserve tide chart` 62 @ 8.9, `… tide schedule` 6 @
      9.7, `… tide table` 5 @ 15.8, `jv fitzgerald …` 4 @ 10.5). Title now
      leads with "Tide Chart 2026"; added a full September daily H/L chart +
      Sep–Dec monthly summary (all generated programmatically from data-json),
      rolled the stale August answer box/tables forward (15-row best-remaining
      table with posted-hours math; Dec 23 corrected −1.86→−1.85 per current
      predictions; Dec daylight-minus count 14→15), species re-pulled, SMC
      hours ladder re-verified at write time, new tide-table FAQ. Judge on
      GSC clicks+position ~10-01. NOTE: the September chart goes stale Oct 1 —
      roll the chart section forward at the October refresh pass.
      Original item: guide earned 20 clicks but ranked 8.8-15.5 for the
      chart/schedule/table cluster; add monthly H/L chart + retitle.
- [x] 2026-09-08: **Constellation Park cluster (Seattle guide refresh)** DONE
      (8442c37) — retitled to "Constellation Park Tide Pools 2026: Seattle &
      Alki Point Low-Tide Guide"; new spine is the Sep 8–10 last daylight
      minus-tide run of 2026 (deepest −1.02 ft Tue Sep 8; verified zero
      daylight minus tides after Sep 10 through year-end), July 12–16 kept
      as record, 2027 return dates added (Feb 15 dusk → Mar 13–14 Good →
      Apr 10–11 first Exceptional → May 7–9 deep run), species list rolled
      to current iNat 60d, naturalist season past tense (re-verified page:
      2026 dates ran May–Jul). 22 script assertions vs committed data.
      Judge title change on GSC clicks+position ~10-01 (baseline: cluster
      11+3+2 impressions, pos ~10, 0 clicks on 2026-09-05).
      Original item: `constellation park tide pools` (11 impr, pos 10.1),
      `low tide constellation park` (3, 11.3), `constellation park low
      tide` (2, 10.0) per GSC 28d on 2026-09-05; title led with
      "Seattle / Alki"; also next-oldest in the §2e queue (vintage 07-12).
- [x] 2026-09-09 **Puget Sound tide chart 2026 DONE** (0bfaa9d) — retitled to
      "Puget Sound Tide Chart 2026: Seattle & Port Townsend Low-Tide
      Calendar"; added remaining-September daily H/L charts for both
      stations (from data-json tides), an Oct–Dec deepest-low-at-night
      table, and a 2027 return ladder (PT Jan 17 / Seattle Feb 15 / first
      Exceptional weekend Apr 10–11; deepest daylight low in dataset Jul 4
      −3.93 ft, matching Dec 24 2026's night record to the hundredth).
      Rolled the Labor Day lead to season close; corrected July monthly
      counts to the repaired fact-range contract (Seattle 24/20, PT 25/21;
      sums now 53 windows / 128 lows / 41%, 33-of-39 = 85%). 135 script
      assertions vs committed data. Judge on GSC clicks+position ~10-07
      (baseline: cluster 15 impr, pos 11.9, 1 click on 2026-09-08).
      NOTE: the September charts go stale Oct 1 — roll both chart sections
      forward at the October refresh pass, alongside Fitzgerald's.
      **Superseded Sep 19 heartbeat:** October added with September history
      retained; next chart roll ~Nov 1. Above 128/41% historical snapshot
      is superseded by current facts: 126 / ≈42%. The Sep 19 freshness
      changes share this page's attribution; do not isolate the title's
      effect at the Oct 7 readout or waive §5's sample floor.
      Original item: `puget sound tide chart 2026` (10 impr, pos 12.1,
      1 click — 10% CTR when shown; GSC 28d 2026-09-05). Give
      puget-sound-low-tide-calendar-2026 the Fitzgerald treatment: "tide
      chart" into the title plus a monthly H/L chart section generated from
      seattle-wa / port-townsend-wa data-json. Refresh, not a new page.
- [x] **Acadia tide chart / schedule** — `acadia tide chart` (pos 19.0) and
      `acadia tide schedule` (pos 16.0) surfaced in GSC 28d on 2026-09-05;
      same intent as the long-noted flywheel query `acadia national park tide
      schedule` (pos 19, 2026-07-24), unblocked since the pipeline stores H/L
      extremes (2026-08-30). Refresh acadia-tide-pools-bar-island-ship-harbor
      with a Bar Harbor (8413320) monthly H/L chart section and Bar Island
      crossing framing; weigh "tide chart" in the title against the current
      title's ranking. Refresh, not a new page.
      **09-20 heartbeat: inline-chart/freshness portion DONE.** Added the
      complete Sep 20–Oct 31 Bar Harbor H/L chart (42 dates / 163 extremes)
      from current facts; replaced the passed Sep 11 lead with Sep 27,
      preserving the historical eight-window comparison. Whole-month
      Nov/Dec below-1-ft counts corrected to 38/42; species and official
      NPS guidance rechecked. Title/slug/original date/gates retained; no
      title experiment. GSC Aug 22–Sep 18: 7 clicks / 779 impressions /
      0.90% CTR / position 7.53; production Regular 7d: 7 PV / 7 IDs.
      This closes the remaining inline-table assignment below. Revisit
      the dated lead after Sep 27; chart rollover due Nov 1. No causal
      SEO or conversion result claimed at publication.
      **09-09 heartbeat: freshness/safety portion DONE (b2a7792).** Replaced
      August-as-upcoming with eight Sep/Oct fact-sheet lows and whole-month
      Sep–Dec totals; original title/slug retained. Removed unsupported
      no-stranding/identical-local-timing claims and crossing-clearance
      implications; NPS quotes reverified. Complete daily H/L tables are
      linked on the September/October calendar pages, not duplicated inline.
      The originally requested inline full H/L chart remains unimplemented;
      keep this item open. Article tide values stay within current fact sheets.
      Baseline: guide 4 pv/7d in production Regular traffic; GSC 28d guide
      4 clicks/498 impressions/pos 7.7; two chart/schedule queries 1 impression
      each, pos 19/16. Build, 18 fact tests, 55 content/source checks and live
      deployment passed. Roll the dated near-term lead after Sep 13.
- [x] Winter 2026-27 seasonal preview (Nov): daylight afternoon lows arrive.
      **Done 2026-11-06** — `winter-tide-pooling-2026-2027` (regional-
      calendars): station-by-station Nov/Dec daylight minus-window counts,
      Puget Sound winter pause (Seattle/Port Townsend zero daylight windows
      Nov–Dec), all-PM king-season deepest daylight lows, Nov 23–26 /
      Dec 22–25 / Jan 20–23 clusters. Every number recomputed from the
      2026-11-06 fact sheets; daylight-at-low vs window-overlap stated per
      §4.2; build + verify-output (149 sitemap URLs) + all test suites
      green. Queue is now below the three-item floor: §2a refill is the
      next run's first priority.
- [x] **2026-09-10 CA hub refresh DONE (8b53e98)** —
      `best-tide-pools-california-2026`: replaced July-as-upcoming with
      Sep 27 / Oct 25 comparisons, whole-month Sep–Dec daylight-minus
      counts, and rechecked Dec 22–25 lows. Explicit July–December scope
      and 30-minute daylight-overlap threshold; northern Christmas Eve
      lows are after sunset, not daylight at low water. Current official
      Cabrillo/Fitzgerald hours and holiday closures replace unrestricted
      access claims. Original title/slug/publish date and gates retained;
      stale July featuredRoundup removed. Build, 18 fact tests, 120 checks,
      20 internal links, 10 official sources, Vercel and live browser passed.
      Production Regular baseline: 0 pv in the preceding 7d. Roll the
      near-term September lead after Sep 27; do not expand beyond the
      fact-sheet date scope without new data.
- [ ] **Sunset Bay refresh** — existing refresh-queue candidate below,
      `sunset-bay-cape-arago-tide-pools-2026` (07-16). This is writable now;
      roll the passed August lead and recheck official park access guidance.
      Oct 10 bounded repair: original July/August tables now explicitly archived,
      expired future-date framing and index teaser corrected; tables preserved.
      Full remaining-season/access refresh stays open — do not repeat the
      historical-framing repair or imply access notes were re-verified.
- [ ] Refresh-pass queue (priority e, not additions): choose the next oldest
      exposed guide after the completed California pass. Next-oldest
      explicit candidate by vintage: Sunset Bay (07-16).
      Sep 20 heartbeat: PT chart (operator), Puget roll (Sep 19 heartbeat),
      and Acadia inline H/L are complete. **Two ready-now assignments
      remain: Seattle low-tides-2026 equity and Sunset Bay.** Refill under
      §2a at the next run's start; do not duplicate completed chart/title
      work. Sep 21 weekly indexing batch is also due after higher priorities.
      Sep 19: §2a refill done — **five ready-now assignments: PT tide chart
      equity, Seattle low-tides-2026 equity, Puget October chart roll,
      Acadia inline H/L, Sunset Bay.** The generic refresh queue is still
      not a separate assignment and November's preview is not writable this
      week.
      Sep 18: operator completed Port Townsend and heartbeat completed La Push.
      The generic refresh queue is not a third assignment and November's
      preview is not writable this week. Section 2a demand-led refill is the
      next run's first priority; do not duplicate shipped title/chart work.
      Sep 17 heartbeat completed the Oregon calendar assignment; four
      ready-now items remain (Port Townsend, La Push, Acadia and Sunset Bay).
      Done 2026-09-10 heartbeat (8b53e98): CA hub (07-15) — see its
      checked item above. Sep 15 heartbeat added three specific post-run
      refresh assignments above; five ready-now P1 items now remain.
      Done 2026-09-08 heartbeat (2e2a55c): WA hub (07-14) refreshed to
      Sep 9–12 station-specific times and autumn daylight limits; July/August
      retained as past comparisons with July–December scope, not full-year
      records. NPS closure rechecked; Second Beach parking fee corrected.
      Build + 18 fact tests + 62 content/link checks passed; Vercel and live
      page verified. Roll its dated September lead after Sep 12 alongside
      La Push. Related-guide cards still expose old August framing from
      best-tide-pools-oregon-2026 and west-coast-minus-tides-july-11-14-2026;
      inspect those source descriptions during later refresh passes.
      Done 2026-09-08 (8442c37): seattle-alki (07-12) refreshed — see the
      checked Constellation Park item above for details.
      Done 2026-09-07 (second session, 2000e19): oregon-coast-minus-tide-
      calendar-2026 rolled past Aug 29 — the answer box, both dated FAQ
      answers, the August section, and the weekend section now lead with
      the Sep 9–12 last-morning run (deepest Wed Sep 9 Newport −0.95 ft
      5:39 AM; Sat Sep 12 last weekend morning, Garibaldi/Newport grazing
      the line) and hand off to the Oct 25 / Nov 22 / Dec dusk story
      already in the tables. Aug 29 preserved as record. All 10 shipped
      numbers script-asserted against 09-07 public/data-json, including
      "no AM daylight minus tide after Sep 12" across all four stations.
      Monthly tables verified still current — no changes needed there.
      Original NOTE: stale since ~Aug 30; it still sold Sat Aug 29 as
      "the best window still ahead" (last rolled 08-21; top-8 click
      earner, 8 clicks/28d).
      Done 2026-09-01: la-push-second-beach-tide-pools-2026 (e2a4b26) —
      rolled to the Sep 9–12 last-morning-minus-tide run (verified against
      the dataset: no AM daylight-minus windows remain after Sep 12 in
      2026); July/Aug preserved as record; Rialto closure re-verified and
      the NPS quote updated to the page's current wording (closure language
      stays until Oct 15); NPS trail figures corrected; species re-pulled;
      Mar 23–26 2027 return pointer; finder/month-page/Puget pathways.
      Done 2026-08-31: port-townsend-fort-worden-tide-pools-2026 (f99a545) —
      rolled to the Sep 5–10 Labor Day run (year's last; Mon Sep 7 −1.11 ft
      Great 80), July 11–16 preserved as record, species re-pulled, after-Sep
      darkness quantified, dead www.parks.wa.gov source host fixed →
      parks.wa.gov, North Beach adjacency cited to Jefferson County.
      Done 2026-08-30: pacific-grove-tide-pools-2026 — rolled the lead and
      ranked tables through Dec 2026, refreshed the iNaturalist snapshot,
      rechecked NOAA/CDFW/California State Parks sources, and added direct
      pathways into the finder, Trip Picker, calendars, and Monterey chart.
      Done 2026-08-25: cabrillo-tide-pools-2026 (df090e5) — July/Aug dawn
      lows retired to record (07-03 stamps preserved; rolling window can't
      recompute them), ranked table now the six remaining usable dates
      (Nov 24 −1.36 ft 3:09 PM added; Dec 26 after-close near-miss row),
      new Sep–Dec month-cadence table (Nov's and Dec's best windows both
      land on the two park-closed holidays), species note honestly rolled
      (sea hares out of the 60d log, Pismo clams in), all five external
      sources re-fetched and claims re-verified, July month link → Sep.
      Done 2026-08-23: puget-sound-low-tide-calendar-2026 FULL
      roll-forward (64160c4) — answer box, description, first table,
      FAQs, weekend section, station comparison, and closing now lead
      with the Sep 5–10 Labor Day run (PT −1.11 ft Labor Day, Great 80;
      Seattle −1.02 ft Sep 8; the year's last run, a Puget-Sound-only
      event — outer-coast lows land pre-dawn). July/Aug preserved as
      record with honest stamps; run-link now targets the 2026-09
      month page.
      Done 2026-08-21: oregon-coast-minus-tide-calendar-2026 second pass
      (43e04e8) — rolled past the Aug 11–14 run (page was still selling
      it as upcoming a week after it ended, at #2 traffic 26 pv/7d;
      picked over cabrillo on exposure). Now leads with Sat Aug 29
      (best remaining 2026 weekend window), Oct 25, Nov 22 Port Orford
      dusk, plus next-Great pointers (Jan 21 2027 Port Orford; coast-wide
      May 7–9 2027).
      Done 2026-08-18: la-jolla-tide-pools-best-dates-2026 (9d347c2) —
      ranked table now the remaining Nov–Dec afternoon lows (July run
      retired to record-book note), month table Sep–Dec + honest
      partial-August line, Oct 10–12 zero-line stretch and Oct 25
      opener as near-term guidance, species re-pulled (Hamann's Aeolid
      new #1, 111 obs), FAQs rest-of-2026, July month links → Sep
      calendar. Picked over cabrillo: it's the king-tides guide's
      default gate station (top page, 54 pv/7d).
      Done 2026-08-11: fitzgerald-marine-reserve (0463709) — July table
      replaced by rest-of-2026 inside-posted-hours table (Aug 11-14 run
      vs the 8 AM gate; Oct 25 / Nov 24 / Dec 23 afternoon windows);
      SMC close schedule re-verified (four-step ladder); FAQs to
      rest-of-2026; species re-tallied.
      Done 2026-08-10: pillar-point-tide-pools-2026 (af4719a) — best-8
      table rolled to the Aug 11–14 last-dawn-run + Sep dusk pivot,
      July retired to record-book caption, partial-Aug month row,
      Nov 22–27 preview, species re-pulled (Heath's Dorid in).
      Done 2026-08-08: puget-sound-low-tide-calendar-2026 (b025d62).
      Done 2026-08-04: oregon-coast-minus-tide-calendar-2026 (123e903) —
      answer box/FAQ/weekend section now lead with Aug 11–14; July preserved
      as history; Sat Aug 15 flagged as 2026's best remaining weekend window;
      verified no Great-band daylight window after Aug 14. NOTE 2026-08-02:
      what-is-a-minus-tide was listed here but is NOT actually stale — its
      tables are calendar-2026 aggregate constants (940 minus tides / 535
      daylight etc.), no passed dates; the "Computed 2026-07-03" stamps stay
      honest, and the annual counts can no longer be recomputed anyway (the
      rolling data-json window starts at today). Done so far:
      how-to-read-a-tide-table 2026-07-27, Haystack Rock 2026-07-28 (234a8b6),
      how-to-plan-a-tidepooling-trip 2026-07-29 (64c12ae),
      golden-hour-low-tide-photography-calendar 2026-08-02 (all 24 windows
      were passed July dates → rewritten to the Aug 10-13 last-dawn-run story;
      Rialto/Mora closure advisory added; north-vs-south light split is the
      new angle).

      **Sep 22 correction to the Aug 2 exemption:** preserved above as history.
      The Jul 3 snapshot was partial-year, not annual, and omitted 13 early-July
      West Coast lows. Historical backfill now permits a full Jul 1–Dec 31
      recomputation: 953 minus tides / 548 windows with ≥30 minutes of daylight.
      The reconciled article is verified locally; publication remains pending.

## P2 — product

- [x] 2026-09-13 **Prediction-versus-route-access vocabulary audit — DONE
      with a scoped verdict** (commit c1a02bd). Audited Finder, Trip
      Picker, tide-curve labels and methodology together. Shipped: a
      shared PredictionCaveat line rendered with results in both tools
      ("predictions say when the water is low, not whether a beach,
      trail, or shore is open or reachable — check the land manager")
      plus a matching Honest Limitations bullet on /methodology/.
      Deliberately KEPT "walkable" and "arrive by": they are the site's
      defined terms, documented in /methodology/ and used on ~20
      surfaces (home, hubs, station pages, ICS, newsletter); renaming
      them only in tools would fragment vocabulary, and a site-wide
      rename is a large churn with no demonstrated reader harm. The
      defect the Glass Beach incident exposed was undisclosed access
      implications, now disclosed at point of use. Reopen only if a
      reader report shows the retained terms still mislead.
      Original item follows. ~~Finder and Trip Picker still label the
      shared +1-ft threshold "walkable" and emit generic "arrive by" /
      "be on the beach by" instructions. These are calculations, not
      verified clearance or walking-time rules for every listed spot.
      Audit the shared labels, curve accessible names and methodology
      together; use neutral threshold/window language and preserve the
      underlying predictions. Apply the new §4 claim gates before
      shipping. The Glass Beach article correction did not change tool
      code or certify other guides.~~

- [x] 2026-09-02 **CLOSED — unmeasurable at current traffic** (largest gate
      source is 9 clicks in 26 days against a 30-event floor; §5 new rule).
      Gates stay; they are the calendar-feed path. Original item follows.
      ~~**Judge the 2026-08-07 article_gate experiment** (~08-21, or once
      station-guide uniques post-change reach ~100 — tiny-n rule applies).
      All 13 station-guide articles now end in the station's CalendarGate
      (source `article_gate`) instead of the generic signup (commit
      a2e2377). Baseline 7d at ship: 27 pv / 27 uniques across the 13
      guides, 0 calendar_gate_clicked (any source), 0 signups. Query
      calendar_gate_clicked + newsletter_signup + ics_url_revealed by
      `source` in PostHog. If article_gate outperforms, consider the same
      treatment for regional-calendars articles (multi-station — would
      need a different design). UPDATE 2026-08-12: that multi-station
      design SHIPPED early on the king-tides guide only (commit 8491e72,
      f-pass — the page is 35% of traffic; see JOURNAL) as
      `MultiStationGate` + `gateStations` frontmatter, source
      **article_gate_multi** so this readout stays clean. At the ~08-21
      readout, tally article_gate_multi separately (baseline at ship:
      69 pv/7d on the page, 0 gate events any source); if it converts,
      extend gateStations to the state hubs / other regional-calendars
      articles. UPDATE 2026-08-14: month pages now also carry an
      EmailSignup with source **month_page** plus plan-a-visit links
      (commit c7d676c, f-pass — month pages are the GSC click landers);
      tally month_page separately at the readout (baseline at ship:
      seattle 2026-08 was the top month page at 8 pv/7d).
      UPDATE 2026-08-21: readout ran — ALL THREE ARMS EXTENDED per the
      §5 tiny-n rule: article_gate 52 uniques since ship / 0-0-0 in
      production (yesterday's "1 click" was localhost verification
      noise — host-filter gate queries); article_gate_multi 57 uniques
      since 08-12 with one full 1/1/1 chain; month_page 0 signups.
      Re-tally at ~100 post-ship uniques per surface (multi likely
      first, ~08-28). UPDATE 2026-08-22: a fifth arm exists — the new
      /calendars/ hub (commit 634f5b6) runs CalendarGate with source
      **calendars_page** (baseline at ship: 0 events, page brand-new);
      tally it separately alongside the others.
      UPDATE 2026-08-30: **article_gate_multi readout ran at floor**
      (106 uniques since 08-12, 1/1/1 chain — the site's only
      article-surface signup; not separable from article_gate's 0/96,
      but strictly better-targeted than the generic end_article signup
      it replaces). Treatment EXTENDED (commit 57c5c22): gateStations
      added to the 3 state hubs + oregon-coast-minus-tide-calendar +
      puget-sound-low-tide-calendar; measure per-pathname so king-tides
      stays clean. Remaining arms all extended (below floor):
      article_gate 96 uniques 1/0/0, calendars_page 4 uniques,
      month_page 0 signups. FOLLOW-UP later 2026-08-30: article_gate
      crossed the surface floor at 102 uniques with 2 clicks / 0 reveals /
      0 signups. Only two click events still means no defensible treatment
      change; extend and re-tally after meaningful click volume. The newly
      extended multi-gate surfaces remain below floor.

- [x] 2026-08-05: **07-19 CTR retitle JUDGED — qualified win, titles stay**
      (see JOURNAL 2026-08-05). Site CTR 1.66%→1.94%, month pages 0→~12
      clicks (seattle-08 1.6%, pt-08 3.6%, la-push-08 2.0%), king-tides
      4.3%, Acadia 2.3% @ ~8. Still 0%: pillar-point 0/129 and la-jolla
      2026-08 0/128 — but query drill-down shows intent mismatch (NOAA
      highs+lows table seekers / fully-anonymized queries), NOT title
      weakness → routed to the high/low-pairs item below; no re-retitle.
      Finder landing (07-22): 0/49 @ 41.5, still junk-dominated, <100
      impr → tiny-n window extended to ~08-19. UPDATE 2026-08-20:
      re-check ran — /tools/tide-window-finder/ now returns zero rows
      in GSC pages 28d (baseline was 67 impr @ ~52). No verdict at
      n=0; no re-title. The ZIP→nearest-station lookup (P3) is the
      more plausible lever for this surface.
- [x] 2026-07-22: /tools/tide-window-finder/ landing copy DONE (commit
      386e4e6) — intent-bearing title/H1 ("Find the next low tide near
      you"), three sections below the tool linking depth explainers,
      methodology, all 4 state hubs, and sibling tools. Baseline to judge
      against in ~2 weeks: 67 impr / pos ~52 / 0 clicks (GSC 07-19).
- [x] 2026-08-30: **Full high/low tide sequence published.** "high tide acadia"
      / "acadia high tide time" queries had landed on our
      low-only pages at pos 20–45 (GSC 07-19). At the time, highs weren't in
      fact sheets or pages, so the pipeline decision came before new copy.
      ALSO (2026-07-24): the windows dataset
      only carries lows below ~+1.0 ft (77 of ~400 days have no entry at Bar
      Harbor), so a full "Bar Island crossing schedule" page is equally
      blocked; the same pipeline decision unblocks both, plus the flywheel
      query "acadia national park tide schedule" (pos 19, GSC 07-24).
      MORE EVIDENCE (2026-08-05, retitle post-mortem): pillar-point's only
      visible GSC queries post-retitle hunt NOAA annual tide-table PDFs for
      station 9414131 (highs+lows) — the cluster's 0/129 CTR looks like
      this same lows-only intent gap, not titles. Three query families now
      pointed at one fix. The NOAA pipeline now stores daily H/L extremes;
      station pages expose the next seven days and every published month page
      includes a complete high-and-low table. Metadata now names that intent.
- [x] 2026-07-05: iNat taxa filter DONE — terrestrial strays (Garden Snail,
      Pacific Banana Slug, land Helicidae, woodlice) excluded by ancestry.
      scripts/pipeline/species.mjs owns fetchSpecies + a TERRESTRIAL_CLADE_IDS
      ancestor-id blocklist (Stylommatophora, Insecta, Arachnida, Myriapoda,
      Entognatha/Collembola, Oniscidea); over-fetches per_page=30 then filters to
      top 10. scripts/pipeline/refresh-species.mjs re-ran the 12 stations from
      stored lat/lng (species-only diff, no NOAA churn). Verified Garden Snail
      gone from Seattle; marine sea slugs (incl. Hopkins' Rose) retained.
- [ ] NDBC buoy swell for 7-day conditions row (spec §4f full version).
- [x] 2026-08-30: ZIP → nearest-station lookup for the finder — generated
      static table from the official 2025 Census ZCTA Gazetteer; lookup and
      distance math run locally in the browser and analytics never receive the
      submitted ZIP.
- [x] 2026-08-30: Per-station OG images — generated 1200×630 PNGs with station
      name, next-window fact, and mini annual heatmap during every build.
- [x] 2026-08-30: **Article/guide `og:image` coverage completed.** (Discovered
      2026-07-14 while
      auditing the favicon). The root `app/opengraph-image.tsx` covers the
      homepage, but nested `/guides/[slug]` pages inherit no og:image in the
      static export, and `/opengraph-image` itself 308-redirects. Add a
      per-article (or at least a stable site-wide) og:image so social shares and
      article rich-result thumbnails have an image. Pairs with the per-station
      OG-image item above. NB: Article JSON-LD `image` was intentionally left
      unset until the real image landed; it now references each generated guide
      card, matching Open Graph and Twitter metadata.
- [x] 2026-07-05: Featured-roundup slot on /beaches/[state] hubs DONE — data
      driven from article frontmatter (new optional `featuredRoundup: {states,
      event, until, teaser}`; getActiveRoundup() in src/lib/content.ts). Renders a
      kelp-accented .roundup-card under the answer-box only while `until` >= build
      date, so it clears itself on the daily rebuild after the event. The West
      Coast Jul 11-14 roundup now surfaces on wa/or/ca hubs and is absent from me.
- [x] 2026-07-27: **OWNER-DIRECTED exit-intent signup SHIPPED** (commit
      bf8f73b) — desktop pointers only (hover+fine media query), real
      top-edge exits only, 2nd pageview or later (tw_pageviews localStorage
      counter), once per visitor ever (tw_exit_prompt cap), suppressed while
      any inline .signup-box is in viewport (without burning the cap) and
      for visitors with a prior local signup; dismiss via close button,
      Escape, or backdrop click; copy matches "Sent every Thursday".
      Signups go through the shared EmailSignup with **source:
      "exit-intent"** (NB: the measurable property on newsletter_signup is
      `source`, not `form` — existing inline forms already use it) and a
      capped `exit_intent_shown` event records prompt impressions. All six
      behavior gates verified in-browser against the built site;
      exit_intent_shown verified landing in PostHog (from localhost —
      host-filtered out of production metrics).
- [x] 2026-09-02 **CLOSED — unmeasurable at current traffic** (playbook §5, new
      rule: a verdict date is never extended twice). Surface left as is; it
      costs nothing. Original item follows.
      ~~**~2026-09-21 (extended 2026-08-24, before that 08-10): judge the
      exit-intent prompt** — at 08-24 check-in: 25 impressions all-time,
      0 signups — still below the §5 ~100-impression floor, extended
      again per the tiny-n rule (re-check at ~100 impressions or ~09-21;
      accrual rate is ~6/week). At 08-10: 12 impressions, 0 signups.
      Original spec: in PostHog compare
      `exit_intent_shown` count vs `newsletter_signup` where
      source="exit-intent" (host-filtered) over the first 2 weeks. If
      impressions accumulate with zero signups, revisit copy; if it
      converts, consider extending eligibility (e.g. 1st pageview).
      **PRE-REGISTERED DECISION (owner review 2026-08-31): hard deadline
      2026-10-01 — if still <100 impressions by then, RETIRE the prompt
      instead of extending again.** Rationale: desktop-pointer-only by
      design while 44% of traffic is mobile, and ~6 impressions/week can
      never reach the floor in useful time; the ZIP pathways shipped
      2026-08-31 serve the same intent on every device.
- [ ] "Tidepooling 101 in 5 days" email course content (ships with Resend).
- [ ] **Owner decision pending — exit-intent retirement.** This is the
      same unresolved authority conflict as the P0 "Owner reconciliation
      still required" item, not a new scheduled experiment readout. Oct 1's
      recorded deadline result was 93 impressions / 2 signup events, below
      the Aug 31 owner's <100 retirement threshold; the morning keep-live
      instruction conflicts with that direction. No owner override was
      identified in the Dec 1 review. Keep the experiment closed and resolve
      that conflict before altering the surface. The original retirement
      direction has not been cancelled; no prompt change or new extension
      is recorded. See the Oct 1 and Dec 1 heartbeat journals.
- [ ] Print stylesheet polish for month pages (page-break rules).
- [ ] 2-4 new stations: Crescent City CA (9419750), Westport WA (9441102),
      Woods Hole MA (8447930), Crystal River FL? — verify ids + tidepool
      relevance first; prefer harmonic.

## P2 — infra / reliability (discovered 2026-07-03)

- [ ] **Dec 27 — investigate iOS Google Search App stack-overflow events.**
      Three production Regular events on `/guides/king-tides-2026-2027-dates/`
      at Dec 26 02:25:05–06 UTC report `Maximum call stack size exceeded.`
      Browser is Google Search App 451.3 / iOS. Repeating `Ak`/`Ck` frames
      reference document line 236 with no usable source map; current HTML
      there is a table cell and lacks those declarations. Direct Chrome
      load/form checks did not reproduce it. Reproduce in the affected
      app or obtain useful source/recurrence evidence before attributing
      cause or changing code. Three events are not three verified people;
      successful Chrome checks do not establish iOS health. Evidence:
      Dec 27 heartbeat `exception-details.json` / `exception-context.json`.

- [x] **Nov 4 local dependency-install drift — resolved Nov 6.** Morning
      operator deliberately ran `npm ci`; afternoon readback confirms
      installed Next and the lockfile both **16.4.4**. No dependency-file
      edit here. Original finding: the main checkout's
      installed Next is 16.3.3 while package.json/lock pin 16.4.4. Today's
      refresh CI did use 16.4.4. Before relying on another local build,
      install the lock in an isolated checkout (or deliberately synchronize
      the main installation without touching held source). Nov 4 heartbeat
      ran `npm ci` only in isolation and repeated both builds with 16.4.4;
      the first copied-dependency build was not counted as release evidence.
      No production downgrade or dependency change is implied.

- [ ] **Nov 2 development-dependency audit follow-up.**
      **Latest Nov 18 read:** production audit zero; full audit 11 entries
      (8 moderate / 3 high), with high compression/serve/zod. No dependency
      edit this run; earlier dated counts below are historical snapshots.
      Historical Nov 2 snapshot: patched production
      lock has zero production findings, but full audit reports 21
      development package entries (18 moderate, 3 high). Compression/serve
      remain high; zod is also high. Moderate chains include minimatch
      and fast-uri. Review compatible narrow fixes in isolation; never
      accept npm's proposed ESLint/Next-config/serve force-downgrades.
      Preview remains loopback-only with compression disabled. This
      supersedes old package-count snapshots, not the exposure caveats.
      **Nov 17 recheck:** after the bounded Next 16.4.6 patch,
      production audit remains zero; full audit is **19 development
      entries (7 moderate, 12 high)**, down from today's 20 entries
      (8 moderate, 12 high). This is the current count, not the Nov 2
      snapshot above. No new affected package names introduced. The
      compression/serve and lint/glob/type-tooling follow-ups remain;
      today's preview used Python bound to 127.0.0.1.
      **Nov 4 read:** fresh locked installation reports 12 full-audit
      entries (9 moderate / 3 high); production-only audit remains zero.
      Compression/serve and zod remain high. No lockfile patch or audit fix
      was applied; count drift is not evidence of resolved advisories.

- [x] **Oct 12 crawl-path audit follow-up — planning guide freshness.**
      **Promoted Oct 21 to the single P1 trip-planning brief above; article
      repair is NOT completed.** This P2 discovery is closed only as a
      duplicate queue location. Original finding:
      Before promoting `how-to-plan-a-tidepooling-trip-around-minus-tides`,
      remove its July-29 premise that August 8–14 is still upcoming. Recheck
      the annual-sounding 940/535 totals against the actual dataset scope,
      separate daylight overlap from daylight at low, and review mechanical
      arrive-one-hour-before / route-return wording against current official
      sources. Retain historical tables, URL and signup gates; no new title
      experiment on an uncrawled surface. This is a discovered maintenance
      need, not an extra implementation in today's one-link action. The five
      existing ready P1 briefs remain first in the editorial queue.

- [x] **Oct 6 bounded production-dependency patch.** Sharp 0.35.4 →
      0.35.5 (required @img binaries/libvips 1.3.4, rsvg 2.63.2) and
      source-map-js 1.2.1 → 1.2.2 only; no overrides or framework changes.
      Fresh locked candidate's production audit: two high entries → zero;
      full audit: nine → seven high development entries. Fresh/committed
      builds, 56 tests, lint, types, 136 HTTP routes, social cards and
      desktop/mobile tool/gate checks pass; see Oct 6 journal for caveats.
      Sources: [Sharp advisory](https://github.com/lovell/sharp/security/advisories/GHSA-wq5f-xc86-pv6w),
      [source-map-js advisory](https://github.com/advisories/GHSA-68fv-2mgg-jv7q).

- [ ] **Oct 6 development preview-server finding — compression/serve.**
      `serve` 14.2.6 pins affected `compression` 1.8.1; patched compression
      1.8.2 exists for [GHSA-vc2v-76pw-4v95](https://github.com/advisories/GHSA-vc2v-76pw-4v95).
      Two high development package entries, separate from the five below.
      Today's local preview bound 127.0.0.1 with `--no-compression`; no
      public preview exposed. Review a compatible upstream or narrow
      override path separately; do not accept npm's force-downgrade to
      serve 10.0.2. Production is static export, not this local server.

- [ ] **Oct 3 audit discovery — development-only `braces` advisory.**
      Fresh locked install reports five high-severity package entries from
      one chain: eslint-config-next 16.3.6 → @next/eslint-plugin-next
      16.3.6 → fast-glob 3.3.1 → micromatch 4.0.8 → braces 3.0.3.
      [GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm)
      covers deeply nested-pattern stack exhaustion; advisory reviewed/
      updated Oct 2, no patched release listed; registry latest is 3.0.3
      at this check. Production-only audit is zero. No direct src/scripts
      use found, which is not an exhaustive reachability assessment.
      Do not use `npm audit fix --force`: its proposed ESLint-config
      downgrade to 14.2.35 is not a compatible patch for Next 16.3.6.
      Recheck upstream for a fixed compatible path; isolate and validate
      any replacement/override as a separate improvement. No lock or
      manifest change in the Oct 3 queue-refill heartbeat. Oct 2's zero
      audit was a point-in-time observation, not today's full-audit status.
      **Oct 5 recheck:** same five high development package entries;
      production-only audit zero, registry `braces` latest still 3.0.3.
      No dependency mutation or compatible automatic fix established.
      **Oct 6 recheck:** same five development entries, registry latest
      still 3.0.3. With compression/serve the full audit now has seven high
      entries after today's two production findings were patched; do not
      describe the full audit as clean.

- [x] **Priority: bounded Next security patch after Sep 30 advisory.**
      **Done Oct 1 heartbeat (`1311358`):** Next and eslint-config-next
      16.3.6, isolated fresh/committed builds, 56 tests, lint, TypeScript,
      HTTP/browser checks; critical finding removed. See Oct 1 journal.
      Original brief:
      Production dependency audit reports critical GHSA-vcvr-r3jv-pc5j in
      pinned Next 16.3.3; vendor fix starts at 16.3.6 (audit currently proposes
      16.3.8). Advisory requires attacker-controlled SVG content/attributes/
      styles passed to Node `next/og` ImageResponse. Current only caller,
      `src/app/opengraph-image.tsx`, is force-static fixed div content with
      no request input; config is static export. No exposed input path found,
      not a blanket security clearance. Plan a narrow compatible Next and
      eslint-config-next patch, isolated `PIPELINE_REFRESH=1 npm run build`,
      audit, browser and live verification. No force/bulk dependency update;
      preserve both owner-held articles/evidence packets. See Sep 30 journal
      and https://github.com/advisories/GHSA-vcvr-r3jv-pc5j.
- [x] **Oct 1 residual dependency findings — bounded follow-up.**
      **Done Oct 2 heartbeat (`4565126`):** compatible lock-only patches
      DOMPurify 3.4.16 and brace-expansion 1.1.21 / 5.0.12, no broader
      updates. Full + production audits zero; isolated fresh/committed
      builds, 56 tests, lint, types and browser gates passed. Original:
      Production
      DOMPurify 3.4.14 has low GHSA-p98j-92pf-mc4p through posthog-js;
      dev-only brace-expansion 1.1.18 / 5.0.9 has a high-severity advisory
      group. Both records unchanged by the Next patch. Review affected input
      paths and compatible fixes, then isolated build/audit/browser gates;
      no bulk/force update or claim that today's full audit is clean.
- [x] **Oct 5 indexing audit: reconcile Sep 30 operator tally.**
      **Done 2026-10-05:** per-URL states + reconciling denominators saved in
      docs-internal/indexing-audit-2026-10-05/README.md (27+11+2=40 and
      27+10+3=40; 32.5% not indexed in both samples). Sep 30's 57% figure
      stays unverified (its tally never reconciled). Crawl-path remedy
      saturation documented; no new link batch. Original item:
      Journal says 34 indexed + 17 Discovered + 12 unknown out of 60; sum
      is 63. No saved current packet found. Preserve per-URL inspection
      states next run and report a reconciling denominator before comparing
      coverage. The claimed 57% and Google crawl-budget/link-causation
      interpretation are unverified. Today's run was already reported done;
      no duplicate inspect-60 or additional link batch in the heartbeat.
      **Oct 5 heartbeat qualification:** the script is deterministic
      (every third URL, first 40), not random. Repeated runs are not two
      independent samples; B lacks all 40 individually preserved states.
      A's 27/11/2 tally is reproducible from the packet, but 32.5% is not
      property-wide coverage. Browser Pages report is stale at Sep 20:
      63 indexed / 66 excluded (61 Discovered, 2 Crawled, 3 redirects),
      all known pages, not today's 136 sitemap URLs. Existing relevant
      top-five links and honest lastmod verified again; no proven missing
      crawl path. Cause of exclusions remains unestablished, not proof
      that there is no possible on-site improvement. Next weekly audit:
      preserve complete URL/state lists and compare identical targets.

- [ ] **2026-09-27 discovery: clarify modeled-window versus raw-low count
      semantics in fact-sheet consumers.** `months_2026.lows_below_1ft` is
      `windows.length`, so it omits brief/unresolved dips by design. Current
      Seattle Aug raw NOAA lows <+1 ft = 22 vs 21 modeled windows; Oct 22 vs
      20. Do not call the field an exhaustive prediction count. Summer-dawn
      article corrected today. Audit dependent labels and plan an explicit
      raw-count/window-count contract with regression checks before schema
      changes; never hand-edit generated data or conflate this with zero
      daylight-minus windows. No pipeline changes in the Sep 27 heartbeat.
      **Sep 28 recurrence:** today's La Jolla refresh called 28 November
      windows "lows"; raw NOAA negative/positive extrema show 30 lows
      below +1 ft. December is likewise 26 raw vs 25 modeled. Article
      fixed in `f55b540`, but shared schema/consumer audit remains open.
      Before publishing any such count, check whether the source counts
      raw tide extrema or resolved windows and label that exact quantity.
      **Sep 29 consumer found:** `storm-beachcombing-winter-swell` also
      labels its old 63/68 Oct–Dec totals as raw lows. Today's patch is
      access-only; numerical/daylight and route-instruction claims there
      still need a separate complete-source audit, not a freshness stamp
      inferred from the closure update. Keep the existing numeric tables
      as evidence until reconciled; do not hand-edit generated outputs.
      **Oct 11:** the storm article's numerical/daylight/arrival audit is
      now the first P1 brief (heartbeat-2026-10-11-refill). Work it there
      once; this P2 item remains the separate shared count-contract audit.

- [x] **2026-09-07: fact-sheet date scope fixed and regression-gated (6bca506).**
      Shared `fact-range.mjs` now filters station/coast aggregates to the
      inclusive Jul 1–Dec 31 station-local range. All 16 fact files expose
      `range_2026`; notes explicitly say this is not a full-year record.
      Original 09-06 discovery: `date.startsWith("2026")` included the
      pipeline's intentional June 30 timezone slack, yielding 559 west-coast
      daylight minus windows versus 548 in the monthly sheets. Corrected
      global = 548; total minus tides = 953 (was 964). The best-time guide
      had already been corrected separately in 0070618.
      `npm run test:facts` now runs 18 boundary/station/coast/regional checks
      automatically after every build; prebuild regenerates fact sheets
      from the current dataset. Regression demonstrated 559 !== 548 before
      the fix, then passed on committed and fresh NOAA data. Full
      `PIPELINE_REFRESH=1 npm run build` passed in an isolated copy, so the
      operator's public data/ICS/badges and today's editorial work stayed
      untouched. When expanding the reporting period, change the explicit
      range, monthly fields, and boundary expectations together.

- [ ] **Validate production exception instrumentation before reporting a zero.**
      The 2026-09-04 PostHog project check says exception autocapture / Error
      Tracking is not enabled, while the shipped SDK config has
      `capture_exceptions: true`; `$exception` exists in the event taxonomy but
      has not been seen in the last 30 days, and the active issue list is empty.
      That is instrumentation-uncertain, not a proven observed zero. Use one
      controlled production exception tagged as Automation (or first confirm
      the project-level Error Tracking setting) and verify that it lands before
      restoring exception counts to the health report. Do not pollute Regular
      traffic or infer health from the empty issues view in the meantime.
      **Sep 14 read-only evidence:** production Regular pageviews in the
      trailing seven days report `$exception_capture_enabled_server_side`
      false on 62 events, missing on 266, true on none. Project opt-in is
      null; no `$exception` seen in 30 days. This supports disabled remote
      capture where reported, not a production zero-error conclusion.
      No setting change or synthetic production exception was made.
      **Sep 15 read-only follow-up:** 63 Regular production pageviews report
      remote capture false, 273 omit the property, none report true (7d to
      17:15:33Z). Project opt-in remains null and active issues are empty;
      the instrumentation caveat remains, with no settings change.
      **Oct 2 read-only follow-up:** event taxonomy returns 18 definitions,
      no `$exception`, no next page; project opt-in null. Of 611 production
      Regular pageviews, remote flag is missing on 527 / false on 84 /
      true on none. Client config still enables capture, but ingestion
      remains unverified, not zero errors. No setting or synthetic-event
      change; retain this independent measurement gap after audit cleanup.
      **Oct 5 read-only follow-up:** taxonomy now has `$exception`; one
      Oct 3 Safari bridge `foregroundToBackground.postMessage` exception
      on the Oregon king-tide guide is observed in 7d/28d, not a newly
      reproduced application defect. Remote flag missing on 464 / false
      on 65 / true on zero Regular production pageviews (7d); project
      opt-in null. Some exception ingestion exists; full capture coverage
      remains unverified. No settings or synthetic production events.

- [x] **2026-09-05 CLOSED — production LCP recovered with a real sample.**
      **09-06 measurement correction:** the 63 below counted all
      `$web_vitals` events, not 63 LCP observations, so the asserted sample
      floor was not established. Exact trailing 24h to 09-06 21:34:22Z is
      p75 1,680 ms on 13 events with a nonnegative LCP value (production
      host + Regular traffic). No persistent slowdown demonstrated; keep
      tuning paused and count only LCP-bearing events for future readouts.
      **09-10 heartbeat:** latest 24h p90 5,630.4ms on 27 actual LCP-bearing
      events. This is not a p75 comparison or a demonstrated regression;
      below the 30-observation floor. Monitor the long tail with consistent
      percentiles before profiling or changing code.
      The recheck reached p75 844 ms across 63 `$web_vitals` events in the
      latest 24h, comfortably below the 2.5s intervention threshold and above
      the planned ~30-sample floor. The 09-03 spike did not persist; no code
      change is warranted. Original watch item follows. The 09-03 heartbeat
      measured p75 3.84s across 44 `$web_vitals` events/24h versus 0.73s on 32
      events the prior day. Slow slices were Port Townsend 6.93s (n=2), Seattle
      5.51s (n=5), methodology 4.60s (n=4), calendars 3.36s (n=2), and trip
      picker 3.40s (n=2), while the two highest-traffic guides remained ~0.68s
      and a live-browser route sweep produced no warnings/errors. Do not tune
      on these tiny per-route samples. If station-page LCP stays above 2.5s
      with ~30+ samples, profile the station payload/font/render path before
      changing code.

- [x] 2026-09-02 **Sitemap `lastmod` told the truth for 57 of 121 URLs** — the
      other 64 (all beach/tool/hub/static pages) carried the daily refresh
      timestamp regardless of change; Google discounts an unreliable lastmod.
      Now: real-change pages keep the refresh stamp, articles/index/categories
      use frontmatter dates, finished months keep month-end, everything else
      omits it (src/app/sitemap.ts).
- [x] 2026-09-02 **NOAA station id out of station `<title>`** (kept in
      description and body) — pillar-point-ca: 924 impr / 0 clicks, every
      revealed query NOAA-metadata for 2025. Judge on clicks+position ~09-30.
- [x] 2026-09-02 **Related-guides block on every article** (4 links: same
      category first) — 15 guides were "Discovered – currently not indexed";
      sibling links from indexed guides are the crawl-priority lever we own.
- [x] 2026-09-02 `gsc-query.mjs inspect [n]` — URL Inspection API sample of
      sitemap coverage state; first run: 2 of 6 never crawled, 1 unknown.
- [x] **~2026-09-30: re-run `inspect 60`** — operator reported completion
      Sep 30; counts unreconciled (34+17+12=63 versus stated 60). Comparison
      remains unverified; see Oct 5 follow-up above. Original brief: compare against the 08-27
      baseline (58 indexed / 55 not; 50 never crawled). If the never-crawled
      share has not moved, next lever is consolidating the thinnest month
      pages (Seattle 2026-10 has 2 daylight windows; Port Townsend 2026-10
      has 3) into their station page rather than noindexing — no month page
      is actually empty (audit correction: "0 daylight minus tides" was the
      stricter metric; every month still has daylight windows under +1.0 ft).
- [x] **~2026-10-01: judge the 09-17 month-page retitle** (`{Station} Tide
      Chart, {Month Year}: Low Tide Times and Daylight Windows`) on clicks and
      position, baselines in JOURNAL 2026-09-17 (bar-harbor-me 2026-09 5 /
      952 / pos 7.7; seattle-wa 2026-08 5 / 956 / 7.4). Same run: confirm
      `/guides/king-tides-washington-2027/` and `/guides/king-tides-oregon-2027/`
      moved off "Discovered – never crawled" after the 09-17 national-guide
      by-state pointer; if not, the next lever is the Sep 21 inspect finding.
      **Oct 1 heartbeat readout:** equal Sep 6–16 / Sep 18–28 final GSC
      windows, exact monthly URLs (not the Seattle guide): Bar Harbor Sep
      3→0 clicks, 511→191 impressions, position 8.02→8.80. Exposure floor
      met, no improvement shown; month aging/query mix confound causation.
      Keep title, no new variant. Seattle Aug 1→1 click, 491→65 impressions,
      7.31→7.17; below floor, single extension below. WA/OR 2027 guides both
      Google PASS/Submitted and indexed, matching canonicals, crawled Sep 27.
      This verifies current index states, not attribution to the link edit.
- [x] **Oct 15: final Seattle August month-title readout — CLOSED
      unmeasurable (§5, 2026-10-15).** Full post-retitle window Sep 18–
      Oct 13 (exact-page daily GSC): 1 click / 77 impressions, below the
      100-impression floor; one extension already used, so no second.
      Daily impressions decayed from ~15/day (Sep 18–19) to near zero by
      Oct 9–13 as the August archive aged out of seasonal queries — the
      forecast rate never held. Verdict: unmeasurable at current traffic;
      the retitled template stays (costs nothing, applies to all 48 month
      pages). No causal claim either way; do not restart the closed signup
      experiments.

- [x] 2026-08-31: **Past-month pages fixed — they had been publishing wrong
      numbers** (owner review pass). The rolling windows dataset had dropped
      July/August, so every published past-month page said "0 low tides"
      (July pages wrong since ~Aug 1; seattle 2026-08 was 1,291 GSC impr/28d).
      Pipeline now backfills windows to the earliest month in
      published-months.json (past windows stored curve-less to hold file size);
      ended months render an archival banner + past tense and keep real
      numbers; ICS/index.json/calendars/trip-picker got explicit forward
      floors so no surface regresses to past windows. Guarded forever by the
      new **postbuild gate `scripts/verify-output.mjs`** (rendered numbers
      vs data, no retro ICS events, sitemap↔out parity) which runs locally,
      in the cron, and on Vercel. Cron drift also mitigated: 4 staggered
      schedule slots (04:47/07:17/10:17/13:47Z) + skip guard, so a refresh
      should land before the agent session without manual dispatch — watch
      the first few days.
- [x] **~2026-10-05: read the Sep 11 national king-tides schedule refresh**
      **Done 2026-10-05 (observational, floor met):** bare-2026 cluster >100
      new impressions; head query 227 impr / 1 click / pos 7.6 vs baseline
      81 / 0 / 9.6; page 85 clicks / 4,698 impr / 6.9 vs 39 / 1,829 / 6.9.
      Directional keep; print-utility + seasonal confounds noted; experiment
      closed, no extension. **Heartbeat measurement correction:** property
      queries/rolling script dates above include pre-change exposure and
      are not the exact affected-page post-change sample. Equal 22-day
      exact-page/date comparison Aug 20–Sep 10 vs Sep 12–Oct 3: page
      40 clicks / 2,010 impressions / pos 6.94 → 69 / 3,761 / 6.84;
      exact head query 0 / 95 / 9.60 → 0 / 141 / 6.60. The post-change
      head query alone meets the 100-impression floor, but does not show
      a head-query click lift. Keep/closed stands as an observational
      decision with seasonal/concurrent-change confounds, not a causal
      conversion result or a new experiment. See journal. Original item:
      (`36aebb1`) on GSC query/page/date data. Baseline: page 39 clicks /
      1,829 impressions / position 6.9 over 28d; bare-2026 target cluster
      ~140 impressions (head query 81 / 9.6 / 0 clicks; predictions
      20 / 8.1, PDF variant 16 / 8.8, singular king tide 15 / 14.3).
      ~140/28 = 5 impressions/day; 100-impression floor takes ~20 days,
      within the 60-day limit. Wait for at least 100 new target-cluster
      impressions, account for GSC lag, and compare clicks/position—not
      site-wide CTR or PostHog referrer views. This is an observational
      content/title refresh, not a randomized test or an isolated title
      effect. One extension maximum; retire as unmeasurable if needed.
      The old gated-signup experiment remains closed.
      **Sep 14:** the same guide gained a print utility, with title, tables
      and article dates unchanged. Include this concurrent surface change in
      the Oct 5 observational readout; no isolated print/conversion test began.
- [x] **2026-09-14: read the 2026-08-30/31 search+conversion pass on GSC
      date-dimension data** (tiny-n rules apply). Baselines at ship
      (GSC 28d to 08-29): site CTR ~1.3%, clicks ~3-5/day, impressions
      300-500/day; pillar-point station page 0 clicks / 897 impr;
      la-jolla 2026-08 month page 0 / 837; seattle 2026-08 10 / 1291.
      Things shipped against them: full H/L tables + metadata (08-30),
      past-month integrity + archival forward-routing (08-31), ZIP
      pathways (08-31). Also tally the new PostHog sources:
      zip_lookup_used tool=home/guide_footer (result=redirected),
      station_selected selection_method=zip, and signups by source.
      **Attribution note: before 2026-08-31, month-page and station-page
      CalendarGates reported source=tool_gate** (no prop passed) — the
      "tool_gate = finder" readouts in earlier journal entries conflate
      those surfaces. From 08-31 they report month_gate / station_gate;
      segment all gate readouts at that date.
      **Completed Sep 14 heartbeat, observational/no isolated gain established.**
      Equal 12-day date windows (Aug 18–29 vs Sep 1–12; exclude both change
      days): site 54→102 clicks, 4,220→6,426 impressions, position 8.73→7.43.
      Pillar Point station 0→0 clicks / 359→558 impressions / 7.75→7.74;
      La Jolla August 0→0 / 407→34 / 7.35→8.65 (post period below floor);
      Seattle August 5→0 / 582→267 / 7.37→7.04. Ended-month seasonality,
      Sept 2 retitles, new content and crawl links confound attribution.
      Keep the factual fixes and ZIP utility; don't claim the package caused
      the site-wide rise or judge the low-sample La Jolla page. Since Sep 1
      00:00 EDT: home ZIP redirects 14, guide-footer redirects 1, Finder ZIP
      matches 26 / misses 1, ZIP station selections 26; four signups (tool_gate
      3, end_article_gated 1) are too few for a conversion verdict. The already
      retired signup variants remain closed; Sept 30 indexing/title and Oct 5
      national-query readouts remain separate.
- [x] 2026-09-02 **CLOSED — unmeasurable at current traffic** (needs ~100+
      pv on one page; the site does ~7 signups per 28 days). Signup stays.
      Original item follows.
      ~~**~2026-09-16: judge the 09-02 end_article_gated signup on the
      king-tides guide** (tiny-n rules apply; needs ~100+ pv on the page
      since 09-02). Baselines at ship: guide 124 pv since 08-12 with
      article_gate_multi 1 click / 1 signup all-time; site signups÷uniques
      0.47% (1/214) trailing 7d vs 1.5% target. Compare newsletter_signup
      source=end_article_gated against the gate's continued readout; if
      both stay near zero at real volume the article-end surface itself is
      the suspect, not the component.

- [x] 2026-08-30: **Next.js August security release applied** — upgraded
      `next` + `eslint-config-next` from 16.2.10 to 16.3.3 after the official
      08-25 release and a production audit flagged the pinned version. Build
      green on 16.3.3, 122/122 pages. Production-only audit dropped from
      6 findings (5 high, 1 moderate) to 2 transitive findings; direct Next.js
      and bundled sharp findings cleared.
- [x] 2026-08-30: Residual audit findings cleared — removed gray-matter and its
      old js-yaml chain in favor of a narrow YAML frontmatter parser, upgraded
      PostHog/sharp directly, then applied npm's reviewed three-package
      transitive fix. Both full and production-only audits report zero findings.

- [x] TIME-BOMB: **Mora Road construction endpoint — access notices reconciled
      Oct 16, 2026 (`536a635`).** NPS's current-road-conditions.htm lists Mora
      Road Open, last updated Oct 15, while conditions.htm (Oct 13) and
      rialto-beach.htm (Jul 31) still carry the July 8–Oct 15 construction
      notice. The five guides now cite this distinction rather than extending
      the closure or inferring route clearance. Shared station metadata stays
      Second Beach / Third Beach; no new Rialto destination recommendation.
      **2026-08-27 interim fix:** removed Rialto/Hole-in-the-Wall from the shared
      La Push `spots` and blurb in scripts/pipeline/stations.mjs, then regenerated
      committed data/ICS/fact outputs. Finder, beach, and calendar surfaces now
      lead with Second Beach and Third Beach.
      **2026-09-29:** storm-beachcombing guide still carried an unqualified
      Rialto destination pointer despite that shared-data fix. Corrected in
      `caddde3` with an official closure notice; include that article in the
      Oct 15 recheck. For future access updates, search article prose as
      well as shared station metadata; a pipeline fix does not update prose.
- [ ] **Mora/Rialto source convergence — recheck next operator run.** Read
      the NPS road-status, conditions and Rialto route pages together. Preserve
      the qualified notices while the pages differ; unchanged reports need no
      additional edit. Restore Rialto/Hole-in-the-Wall to shared recommendations
      only with sufficient current access evidence, never from an elapsed date,
      tide score or road-open label alone. No physical-route clearance claimed.
      **Dec 23:** source `00f14a9` updates five notices, three FAQs and the
      La Push lead. Road table Dec 19: closed past Mora Campground;
      conditions Dec 20: explicitly closed to vehicles and pedestrians.
      No reopening date. Rialto page now dated Nov 24 but still carries
      the expired Oct 15 notice. Retain separate access/shoreline limits;
      no shared Rialto restoration. Build 130 tests/165 URLs and all five
      public guide checks pass; 163 table lines and all held files preserved.
      **Dec 4:** road table and general conditions now both report closure
      **to vehicles past Mora Campground**, both dated Dec 4. Five notices,
      three FAQ answers and La Push lead corrected in `310005c`; neither
      road notice gives a reopening date. Rialto page still Jul 31 with
      expired Oct 15 construction notice; keep this recheck open and do
      not infer pedestrian/bicycle or shoreline clearance.
      **Dec 1:** sources diverge again — road table still Closed
      (row Nov 24, page updated Nov 29), but conditions.htm, still
      dated Nov 30, now says "Mora Road is currently open," reversing
      its same-dated closure report. Five guides returned to the
      Nov 19 disagreement treatment in `6342ff9` (both reports stated,
      no reopening date, no shared destination restoration); Rialto
      page unchanged (Jul 31, expired Oct 15 notice). Keep rechecking.
      **Nov 30:** road table Closed (row Nov 24); direct conditions
      fetch updated Nov 30 also reports closure, citing an incoming storm.
      No reopening date in either Mora Road notice. Five guides and
      three FAQs corrected and verified live in `880d486`; the Rialto
      destination page still retains its expired Oct 15 notice. Recheck
      all three sources; no shared destination restoration.
      **Nov 19:** road table Open (row Nov 16), general conditions still
      closed due to storm damage (page Nov 17), Rialto notice still expired.
      All five notices and three FAQs updated to describe this disagreement;
      the check remains open until the sources provide consistent evidence.
      **Nov 9:** road-status page changed to **Closed**, dated Nov 9; the
      general conditions page still says Open, and the Jul 31 Rialto page
      retains the expired Oct 15 construction notice. Five guide notices and
      relevant FAQs corrected in this heartbeat. Do not treat the old
      construction notice as the cause of the new closure or infer a reopening
      date. Recheck all three sources; no shared recommendations restored.
      **Oct 18 check:** current-road-conditions.htm remains Open (Oct 15).
      conditions.htm is now updated Oct 17, lists Mora Road Open and has
      removed the construction notice. rialto-beach.htm remains updated
      Jul 31 with the July 8–Oct 15 notice. Two road-status sources agree;
      the route page is still stale. No second five-guide rewrite or shared
      destination restoration in the Fitzgerald-correction run. Re-fetch
      sources when implementing the queued Washington verification brief.
- [x] 2026-08-14: gh CLI auth WORKING again (`gh run list` + `gh issue list`
      both succeed, no 401) — owner appears to have re-authed; item closed.
      (Was: token invalid since 2026-07-25, operator used the public API.)
- [x] 2026-08-30: `npm run lint` is green. Fixed the pre-existing
      react-hooks/set-state-in-effect
      error (src/components/tools-shared.tsx:25 — setData inside useEffect cache
      hit) by deriving cache/loading state without a synchronous effect write;
      generated worktrees/stubs are excluded from the lint surface.
- [x] 2026-08-30: CI Node deprecation cleared in source — Actions log had warned
      actions/checkout, setup-node,
      upload-pages-artifact, upload-artifact, deploy-pages target Node 20 (forced
      to 24). Workflow refs now use the official current majors: checkout v7,
      setup-node v7, upload-pages-artifact v5, and deploy-pages v5.
- [x] 2026-07-18: Deploys now build from committed data (commit 4365733) —
      done as the fix for the day's service-wide NOAA predictions outage, which
      failed the cron and would have failed any Vercel deploy. Plain builds use
      committed public/data-json; only PIPELINE_REFRESH=1 (the cron) fetches
      NOAA. The cron also retries 6x over ~100 min through upstream blips.
      `.pipeline-stamp` gating removed. Local builds no longer churn data files.

## P3 — distribution

- [ ] Quarterly dataset #2 (Oct 2026): "Weekend Window Scarcity Index" — share of
      Exceptional windows that land on weekends, by station.
- [ ] Submit site to relevant directories (tool directories, dark-sky-style
      hobby lists, awesome-lists) — only genuinely relevant ones, no spam.
      2026-08-26: FIRST submission — PR to chrisleaman/awesome-coastal
      (USA section; intertidal-fieldwork framing; owner account, no
      personas): https://github.com/chrisleaman/awesome-coastal/pull/64 —
      MERGED 2026-08-28 08:20Z ("Thank you for the suggestion!") — first
      live external listing; watch PostHog referrers for github.com.
      Channel note: GitHub-PR-based lists are the only directory type an
      autonomous run can submit to (no account creation / third-party
      forms); other candidates surveyed 08-26 were poor fits
      (open-sustainable-technology, awesome-open-geoscience: software/
      research focus; awesome-marine-hacking: dead since 2018). Directories
      needing accounts/forms → owner task, note in JOURNAL if one looks
      high-value.
- [x] 2026-08-09: Badge outreach page DONE (priority-f pass #2 of the week) —
      /embed/ now carries the full "for websites" pitch: what-it-shows /
      stays-current / costs-nothing cards, who-it-fits, honest fine print
      (verified against the actual badge HTML: static iframe, no cookies, one
      per-load ping with station + referrer domain and no visitor identifier),
      station-request CTA to /contact/, calendar cross-link. Inbound only, per
      this item's rule.
- [ ] Reddit/forum participation is OUT OF SCOPE for the agent (authenticity
      rule) — note for the owner instead in JOURNAL if opportunities appear.

## Done

- [x] 2026-07-02: Launch build — 12 stations, 4 tools, 20 articles, embed
      badges, ICS feeds, dataset #1, daily refresh cron, IndexNow.
