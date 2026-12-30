# Revised Codex goal · FOCUS delivery digital twin and Walkthrough

**Revision 2 · Continue Dreamliner Derby with Hangar Heroes in [JaredVogler2/FOCUS_FGI_OPUS5.6](https://github.com/JaredVogler2/FOCUS_FGI_OPUS5.6).** Read this entire file through section 11. This is the full implementation brief. It replaces the previous goal, `CODEX_START.md` and conflicting instructions in the original kit. Use the kit for assets and test examples. Preserve compatible work in the active branch, including uncommitted changes.

**One factory, many aircraft, one race per aircraft.** The factory runs continuously. Each line has its own original target, first forecast and eventual result. The target determines schedule performance. The first forecast determines recovery. The Hangar Heroes represent the people helping those aircraft. Positions cooperate across lines. The shop keeps its existing FOCUS execution grade.

A person passing the TV should be able to answer three questions in five seconds. **When did we first expect to finish? When do we expect to finish now? How much time did we gain or lose?** Give leaders the estimated cost change and a path to the evidence. Keep formulas and detailed financial information off the main race screen.

## 1. Continue safely in the existing app

### Start with the work in progress

1. Inspect the current worktree, staged and unstaged changes, existing Derby pages, data paths, tests and installed Walkthrough. Identify which requirements already work, which need revision and which are missing. Reuse what passes. Do not restart the project or create a second implementation.
2. Complete the missing pieces in dependency order. Verify the per-aircraft data and historical calculations first, then the factory TV, leaderboards and drill-downs. Review the results as a mechanic and as a leader. Use parallel work for independent checks where helpful. Continue beyond the assessment without waiting for routine approval.
3. Finish **both deliverables** in this same task. The first is the integrated digital twin running against the existing FOCUS factory. The second is the freshly recorded, narrated, captioned Derby chapter playing from the app's Walkthrough. If an earlier cut exists, replace it after the revised screens work.

### Integration boundaries

- Stay in the current task branch or assigned worktree. Inspect `git status`, existing changes, relevant instructions, `AGENTS.md` and the current documentation for decisions, app behavior, security, Connect and filming. Record the app revision and the revision of this goal. The original FOCUS reference was `275caae710d13719a711cff8c026603b5552e9e0`. Adapt to the checkout in front of you. Do not reset, replace or downgrade it. If the old work was merged, start from its integrated state.
- Keep [Concept_2D_1](https://github.com/JaredVogler2/Concept_2D_1) read-only during implementation. Reuse the [art guide](https://github.com/JaredVogler2/Concept_2D_1/blob/74465b18f3b135e44bdbf31d49244025e93e013b/ART_NOTES.md), `art/`, `reference/` and `parity_cases.json` at [reference commit 74465b1](https://github.com/JaredVogler2/Concept_2D_1/tree/74465b18f3b135e44bdbf31d49244025e93e013b). The [kit ZIP](https://raw.githubusercontent.com/JaredVogler2/Concept_2D_1/74465b18f3b135e44bdbf31d49244025e93e013b/Dreamliner_Derby_Codex_Kit.zip) is an alternative source for these assets. Extract outside the app bundle. Use existing local copies or original locally drawn sprites if cross-repository access is unavailable. The images and old footage illustrate style only.
- Extend the existing FastAPI `app:app` and bundled Preact/HTM UI. Keep **More → Results → Dreamliner Derby**, `#/derby`, `#/derby?tv=1` and `#/walkthrough/derby`. Give Leaderboards, aircraft details and records stable, shareable in-app links. Preserve back navigation, selected filters, role start pages, keyboard shortcuts and contextual links to native Aircraft, Teams, Results and Costs.
- Ship one app and one Posit Connect bundle with existing authentication, role and area permissions, data store, solver, pricing and grading. Keep the UI and Derby APIs read-only. If needed, implement small authorized reads under `/api/v1/derby` using existing service conventions. Use batched reads and server-side filtering and pagination. No per-line or per-team request storm.
- Durable derived history belongs in the existing worker and storage architecture. Leave source rows, official plans, optimizer objectives, official history and scores intact. Avoid a separate service, second database, browser solver, external runtime assets or iframe. Never expose private records in the public concept repo, static assets or film. Work with synthetic data. Do not access production, read secrets, deploy or push to main.

## 2. Use the running FOCUS factory

The existing FOCUS demo and Derby must observe the **same running factory, published plan revisions, shift results, clock and history**. Open them side by side and compare identical snapshots. Do not generate a parallel factory from the same random seed. The solver is time-limited and independent runs can differ.

| Concern | Start with these source files and reads |
|---|---|
| Demo, chronology and history | `focus_fgi/data/demo.py`, `worker/play.py`, `worker/past.py`, `GET /api/v1/status` and `/shifts` |
| Roster and execution | `api/scope.py`, `api/org.py`, `/org`, `/pace`, `/results`, `/results/over-time` and `/results/{shift_id}` |
| Schedule | `engine/model.py`, `engine/search.py`, `api/read.py`, `/fleet`, `/fleet/{aircraft}`, `/compare` and authorized job reads |
| Economics | `worker/costs.py`, `worker/finals.py`, `api/trends.py`, `api/finals.py`, `/costs` and `/finished` |

Paths above are relative to `focus_fgi/` and `/api/v1` where abbreviated. Verify query names, units and shapes against the checkout.

Inspect `docs/TABLES.md`, `store/schema.py`, retention and publication paths before choosing how to persist new history. Reuse `COST_DAYS` and `FINISHED_AIRCRAFT` where authoritative. Capture missing opening terms and forecast changes before daily consolidation. Keep additive schema changes compatible with `init-db`, SQL Server, PostgreSQL and SQLite as supported by the checkout. Verify the resolved due date, step rates and handoff with `data/assemble.py`, the native engine and finished records. Follow current role, area and historical membership rules for every aggregate, replay, record and link.

At the reference revision, seed 11 generates 34 source aircraft, 18 team codes across three shifts, and one FGI MBU. Position 1 covers Structures and Interiors, Position 2 Systems and Electrical, and Position 3 Test and Quality. Only eligible aircraft race. Stock demo mode must reproduce those facts from FOCUS, including the distinction between source records and eligible racers. Keep ineligible lines in the searchable aircraft view. Scaling the demo changes volume.

Support the intended **55 teams under Positions 0, 1, 2 and 3** through the same dynamic hierarchy. Exercise it with an isolated, clearly labeled automated test fixture using real FOCUS result processing. Leave the stock seed, roster and UI defaults intact. Use a supplied authoritative roster when available. Never fabricate Position 0, relabel native teams, or force a 14/14/14/13 split into stock data. Handle multiple MBUs, repeated position labels and unassigned units.

Use the native factory clock and credit day, including third shift crossing midnight. Label synthetic history via `made_up_before`. Keep plan ID, shift, data version and as-of time coherent. Follow the existing status refresh cadence, discard mixed-version responses and adopt updates between replay scenes. If startup, stale data, expired access, missing history or a revised plan interrupts playback, show the true state and recover safely. Leave gaps visible during replay.

## 3. Give every aircraft a durable starting point

Identify an aircraft by its stable FOCUS ID within its factory or demo dataset. Display the line number as a string with leading zeros. One aircraft appears once regardless of how many teams contribute. Give a new synthetic factory its own history namespace. Restarting a worker or browser must never start a new race.

| What people see | Source and meaning | When it changes |
|---|---|---|
| **Target** | Original commitment for the selected milestone, including source, time and precision. For the FGI view use the original 744 control target per FOCUS and label it explicitly. | Lock the original commitment independently of the forecast. Show revisions separately. |
| **First forecast** | First eligible, complete, dated, published FOCUS prediction for that aircraft and milestone. The translucent ghost stays here. | Lock once. A new shift, week, filter or publication cannot move it. |
| **Expected** | Latest published finish prediction, with an as-of time. The solid aircraft moves with this value. | Update on a coherent new publication. |
| **Finished** | Confirmed final work completion from native FOCUS, with no remaining open work. | Replace Expected on confirmation. Support authoritative corrections and reopening. |
| **Delivered** | Independently verified customer delivery event with its own date and provenance. | Display only when supported. Keep the FGI finish date too. |

### Use the correct dates for each view

Default to **FGI finish vs original 744**. Keep this factory comparison explicit wherever a date or rank appears. Use the following inputs throughout the app, TV, replay and film.

| View | Schedule comparison | Recovery comparison | Date that selects the history period |
|---|---|---|---|
| FGI work | Original 744 target minus confirmed last-job finish | First published FGI work forecast minus confirmed last-job finish | Confirmed FGI finish |
| Customer delivery | Original delivery commitment minus verified customer delivery | First published delivery forecast minus verified customer delivery | Verified customer delivery |

The original 744 unload date is a factory schedule reference. A confirmed FGI finish can close the factory race while customer delivery remains pending. Show both actual dates when available. Never infer delivery from 744, a work forecast, the last job or removal from a plan. If the delivery source is absent, show **Delivery date unavailable** and keep factory results usable. A verified delivery belongs in history even when its target, forecast or cost is missing. Qualify each comparison independently.

Use the original schedule commitment even if it predates the first valid forecast. If FOCUS falls back to a rescheduled 744 for pricing, identify that basis and withhold original-target records until the true commitment is available.

**Capture the baseline at publication, even if nobody opens Derby.** Retain the baseline time, source plan ID and revision, line number, model, customer identifier, target, forecast finish, duration, late minutes, projected total delay cost, currency, price source, resolved due time, lag, all rate bands, assumption version, aircraft reference value and data-quality flags. Freeze valid dates even if price is unknown. Keep corrected facts versioned and traceable. Capture subsequent forecast changes and enough supporting context to replay the actual history efficiently.

- Reuse reliable retained records first. Add minimal additive, versioned, idempotent persistence with the repo's migration and upgrade conventions where required. Use transactional uniqueness and safe retries, including concurrent publication, worker restart and demo reset. Test an existing database upgrade and a clean start. No persistence through GET requests, browser caches or ephemeral Connect files.
- Backfill only what can be proven. Neither a 21-day lookback nor the last saved shift of a day proves the first forecast. With partial history, label the ghost and detail **First available forecast** with its date. An exploratory change from that point may be shown separately. Exclude it from original-forecast ranks, totals, awards and records. If even that date is missing, omit the ghost. A valid original target still supports a schedule rank. A proven original forecast still supports recovery when the target is missing. An independently documented weekly comparison can still proceed.
- Maintain durable baseline, outcome, compact event and revision history beyond ordinary plan retention. Keep current and previous forecasts for comparison. Reopening restores the active aircraft with its original baseline, withdraws any obsolete outcome and recomputes affected totals, ranks, streaks and records. Retain the audit trail. Recompletion supersedes the former result. Never double-count the aircraft.
- Keep blocked, future, departed, missing-price and incomplete records searchable. If `finish_at` is missing while `least_at` exists, show **At least** or **Earliest possible** with the bound. Withhold definitive results dependent on that forecast. If an aircraft leaves with open work, show **Left with open work**. A missing row cannot become a win or cost reduction.

## 4. Make the comparison understandable and reproducible

Selecting a line opens a single aircraft card. Lead with plain results such as **7 days gained · 11 days late · $420K less estimated delay cost**. Show the two comparisons together so a late recovery is easy to recognize. Label all examples as synthetic in test and demo contexts.

Use columns **Measure | First forecast | Expected or finished | Change**. Include the original target, forecast or recorded date, total days from the same starting time, days late, and estimated total delay cost. Give the current days remaining a separate label. Show the verified delivery date alongside work finish when known. Hide unavailable financial amounts behind explicit **Unknown** or **Unpriced** states. Zero is a valid known result.

| Question | Calculation |
|---|---|
| How did we do against schedule? | Use the target and event from the selected row in section 3. Positive means early. While open, use the corresponding estimate, label it **Projected** and withhold final rank. |
| How much time did we recover? | First forecast finish minus latest or confirmed finish. Positive means gained, negative means lost. |
| How long did we expect it to take? | First forecast finish minus baseline timestamp. |
| How long will it take or did it take? | Latest or recorded finish minus that same baseline timestamp. |
| How much time remains? | Latest forecast minus the current factory time while open. Flag a passed forecast with work open. |
| What changed economically? | Opening projected delay cost minus the latest or finished delay cost using identical opening terms. Positive means less cost. |

Use native time semantics and precision throughout. Preserve date-only commitments as dates, compare them by factory calendar day and honor the end of the target day. Compare timed milestones using their timestamps. Show hours when whole-day rounding could reverse the meaning. Keep the target comparison separate from the priced lateness that can include handoff, a different due basis or other terms. Preserve the native signed change where needed for reconciliation, then translate it once into **gained/lost** and **less/more**. Rank on the underlying values before display rounding.

### What the dollar figures mean

- **Aircraft reference value** is optional context in the detail panel. Provide versioned, configurable, hypothetical aircraft values of **USD 250,000,000 for 787-8**, **USD 290,000,000 for 787-9** and **USD 330,000,000 for 787-10**. Support the corresponding synthetic `FGI-8`, `FGI-9` and `FGI-10` model aliases. Unknown models stay unknown. These are simulation assumptions. Keep them independent of delay pricing, rankings and execution grades. If showing **Modeled remaining value**, limit it to an expandable simulation detail, calculated as reference value less modeled delay cost in matching currency.
- **First forecast cost** is the native projected total cost of delay at that forecast. **Expected cost** uses the current projection. **Final cost** is the modeled delay cost at the recorded finish. Keep the native current or final figure available even when pricing changed. Neither aircraft sale revenue nor factory build cost can be inferred from these figures. Do not present booked savings, profit, invoices, a value-retained percentage or a new composite grade.
- Use FOCUS aircraft-specific terms first, then the existing verified customer and minor-model estimate where available. Preserve the demo's own rates. Respect unknowns. Use the selected native daily economic proxy (`daily_airline_economic_proxy_usd` when the configured rates source is used) and avoid mixing in separate hypothetical damages, stress, grace or cap scenarios. Never price an unmatched customer by guessing from another operator.
- For like-for-like recovery, price both timestamps with the frozen opening due time, handoff, currency and stepped terms through the native engine. On repricing, show the native amount alongside the frozen-terms comparison and reconcile the difference. Do not show a change column that cannot be derived from the displayed comparable amounts. If frozen inputs cannot be reconstructed reliably, mark the dollar change **Not comparable**. A price-only revision cannot earn a recovery. A verified date can rank even if the cost is unpriced.
- Use `engine/model.py::lateness/price` and the exact worker rounding. The native price calculation integrates minutes across rate bands. The worker converts the raw result to currency by dividing by 1,440 once. Published amounts are already converted. Never round days before pricing or add accrued `run_up` to a total that already includes it. Keep the native worst-job-once-per-aircraft-per-shift rule for missed-work exposure. Separate priorities, hypothetical gains and risk from delay cost.
- A **Why did it change?** drawer shows the forecast timeline, original and current 744, effective pricing basis, rate steps, accrued and remaining exposure, source, coverage and history. Include critical work, holds, supplier changes, rework, constraints, review outcomes, horizon limits and excluded exposure. Use `/compare` for the previous shift and reliable records for longer history. Label unsupported explanations **Reason unconfirmed**. Link supporting teams, positions and jobs. Selecting a team must also reveal its work across lines, separating verified participation from possible trade coverage. Never assign dollar savings or fault to a team from coincident changes.

## 5. Build permanent leaderboards and dated history

Give **Leaderboards** a visible entry from the game with three tabs. Default to the factory view and current month, with a visible all-time option and meaningful empty states. Show the active milestone, period, scope, coverage and units. In delivery history, lead with the verified delivery date and show one row per aircraft.

| Tab | Ordering and eligibility | Main fields |
|---|---|---|
| **Best schedule performance** | Primary ranking. Sort by days early, descending, using section 3. On-time results precede late results. Require a verified original target and confirmed event. | Rank, line, model, customer where authorized, target date, actual date, early/on time/late |
| **Greatest comebacks** | Sort by time gained, descending, using section 3. Require a proven first forecast and confirmed event. Only positive recoveries earn comeback awards. Keep all signed results in history. | Rank, line, original forecast, actual date, time recovered, comparable estimated cost reduction |
| **Delivery & completion history** | Latest verified event first. Search by line and customer. Include unfavorable, tied, unpriced and partially documented results. | Line, model, customer, target, first prediction, FGI finish, customer delivery, time and cost changes, both rank links |

- Default the history tab to most recent first. Offer this month, last month, quarter, year, all time and custom dates, plus filters for minor model, customer and position. Let users choose past months, quarters and years. Provide sorts for schedule, time recovered and estimated cost reduction. Keep changes in the URL and preserve them when navigating back.
- Use the **actual event date of the selected milestone** for the period. An aircraft finished in January and delivered in February appears in the correct month for each. In delivery mode, compute only comparisons supported by corresponding delivery data. Keep FGI-specific costs explicitly labeled. Do not reuse FGI costs as customer delivery charges.
- Compute period and all-time ranks over the full authorized population for the selected milestone, model, customer and position. Apply the date window only to the period rank. Use competition ranking `1, 1, 3`. Apply a stable ID to order tied rows. Search, resorting and pagination happen **after ranking**. Finding just one line must preserve its real position. Display both ranks on its card and explain any unavailable metric.
- **Rank history** shows the aircraft's all-time standing at each completed month end, using only eligible outcomes through that cutoff. A better finish next month can change all-time standing while leaving last month's competition intact. A source correction to an event date must remove the old entry, place it in the corrected period, rebuild affected standings and records, label revised periods and preserve the prior version for audit. Publish neither a second finish nor a second live award.
- Position filters use evidenced historical participation. Treat shared aircraft once per selected population. Never total position subtotals as though they were disjoint. Link to the teams that contributed without attributing causality.
- Each completed line keeps a pixel-art aircraft card in a searchable hangar. Reuse the line-detail panel and add the two ranks, achievement date, contributing positions and a replay of supported forecast changes. For gaps show the available timeline and identify missing coverage. No invented intermediate plans.

## 6. Give each competition an honest ending

### Each aircraft finishes independently

On first confirmed FGI completion, show a 7–10 second ceremony with the plane, original prediction, real date, days gained or lost, schedule result, comparable estimated cost change and supporting heroes. Celebrate recovery and target attainment separately. Show a respectful completion scene for an unfavorable or unknown result. Queue simultaneous completions without pausing incoming updates. The rest of the factory keeps moving. Customer delivery adds its own verified history event without awarding a second FGI finish.

### The shop competes against its own plan

- Keep **Since last shift**, **Daily race** and **Weekly Fleet Cup** comparisons. Freeze the prior published shift, first published plan of the credit day or first published plan of the FOCUS week as applicable. Retain the opening cohort, time, revision and pricing terms for that period. These snapshots never overwrite the aircraft's lifetime baseline. If the true opening is missing, label a shorter comparison and withhold the award.
- For each opening aircraft compare its opening projection with the latest valid projection or confirmed finish at period end using the period's opening terms. Count each once. Sum signed gains and losses. Show how many aircraft support each figure, such as **8 of 9 timed · 7 of 9 priced**. Never add the lifetime line changes to obtain the weekly headline. Show line and dollar coverage, unresolved items, arrivals, departures, completions and repricing. Reconcile to the current native fleet total in details. The current fleet may differ from the fixed comparison group.
- Award one shared cup at weekly close only for a nonempty, fully comparable cohort with a net reduction in projected delay cost. Label a live lead provisional. A tie, higher cost or partial coverage gets an honest result or waiting scene. Arrivals enter the live display immediately and join the next eligible opening cohort. A disappearance never creates savings. Keep the shop grade and target streak separate.
- Close each month with a **Factory championship** recap of schedule attainment versus the previous comparable month, completions, deliveries, net time recovered, estimated cost change and native MBU grade. Celebrate improvement only for comparable finalized periods. Opening a new period never resets the shop, the hangar or aircraft history.

### Records and trends

Create a permanent animated pixel-art trophy cabinet for best schedule performance, greatest recovery, largest comparable estimated cost reduction, longest consecutive on-time streak, most aircraft completed in a calendar month and highest finalized monthly MBU grade. Keep the date, scope, prior mark, supporting evidence and record holder or co-holders. For the on-time streak, order by original due slots with a stable tie order and mark gaps in eligibility. Never bridge a known missed target or an unresolved gap to claim a streak. Keep the native grade streak across consecutive qualifying finalized shifts separate.

Announce a newly verified record once for 7–10 seconds. Combine simultaneous completion and record scenes where helpful. Use stable event identifiers, durable deduplication and a per-display cursor so repeated refreshes, retries, overlapping workers, history imports and replays never create duplicate awards or announcements. Let users explicitly replay a past ceremony without changing results. Corrected or withdrawn records must reconcile without surprise historical celebrations.

Use existing chart components such as `web/js/chart.js` for monthly and quarterly completions, verified deliveries, schedule attainment, average and median days late, net days recovered, comparable opening versus finished delay cost and net change, and the native MBU execution grade. Show the population and counts behind each series.

**Use two distinct populations.** Throughput and recovery use the completed cohort. Attainment uses all eligible commitments due in the period through the cutoff, including overdue unfinished aircraft in the denominator. Count verified on-time results in the numerator. Exclude future commitments until due. Show missing or uncertain coverage explicitly and withhold an authoritative percentage if the due population is unavailable. Label FGI-only results **FGI scope**. Do not generalize them to factory or customer delivery performance. Use comparable populations for records, trends and recaps.

## 7. Make the factory TV readable from across the hangar

Use original 2D pixel art, the supplied Canvas modules and a 16:9 Charleston sunset with the harbor, bridge, parallax, moving fans, glowing trails, hangar lights, robot mechanics and shared gold cup. Keep the factory visible and the numbers legible. Use a strong silhouette, high contrast, crisp scaling, stable text alignment and restrained motion. Mute by default. Avoid flashes and color-only cues.

- **Race view.** Fill the TV without app chrome. Keep the demo/live state, as-of time, aircraft count and page indicator discreet. Show at most four stable lanes at a time and rotate through every eligible line. Each lane needs a line number, first date, expected or finished date, signed time change in words and a clear target indicator. Use plain language like **3 days gained**, **2 days lost**, **Holding steady**, **On target** and **Still 4 days late**.
- **Three visual references.** The checkered marker indicates the fixed target when known. Omit unavailable markers and label the missing data. The ghost marks the first forecast. The jet marks the latest or confirmed finish. Earlier is ahead. Use a consistently scaled time axis, a clear date label and an off-scale indicator when necessary. Actual movement comes from published changes. Reserve the finished flag for a confirmed event. A jet may beat its ghost and still trail its target.
- **Three headline figures.** Show net days recovered, estimated delay cost change and native shop score versus target. Clearly label the time window, comparable coverage and projected versus finished status. Default the TV headlines to the weekly comparison and label it **This week**. Use **First forecast** on the ghost only when verified, following section 3. Use the entire selected cohort across all pages. Keep the TV free of financial breakdowns and large tables. Allow currency to be concealed and honor source permissions on every surface. Keep employee names, IDs, private notes and individual rankings off the TV.
- **Hangar Heroes.** Use Rivets, Sparks, Turbos and Bolts as configurable visual identities beside the actual positions and scores. Show focus during active work, concern at verified constraints, applause for real recovery and celebration for confirmed achievements. Keep aircraft colors independent of team identity. A team can execute well while an aircraft slips due to a supplier. Explain documented causes only.
- **Pacing.** Keep an approximately 42-second race replay with a short countdown, evidenced forecast changes and the true outcome. A replay ending never closes an open race. Interleave live views with recent completions, top five schedule performers, top five comebacks, records and hero performance. Return frequently to the live race. Each historical view must say which period it covers. Keep ingesting updates during ceremonies and historical screens.
- **Controls.** Within two selections reach a line or the teams in a position. Support pause, scrub, replay, period and shift controls, full screen, touch, pointer, keyboard, TV remote, focus return and Escape. Map shortcuts to real position labels. Preserve state on return. Include semantic HTML and accessible table equivalents for Canvas, reduced motion, no-data explanations and responsive phone layouts. Keep animation time separate from factory time. Stop timers and listeners on navigation, pause hidden rendering and bound caches.

## 8. Preserve the complete native grading system

Build a drill-down from **Everyone → MBU → superintendent/position → team → shift → scored jobs**. Also support a position split by shift. Keep the MBU accessible even when `Org.overview` collapses a single-child parent. Use `(team, shift)` in the roster, `(shift_id, team)` for results and `(mbu, superintendent)` for positions. Use shift-time membership for historical grades. Preserve the native area and shift semantics. Never combine two identically named positions from different MBUs by accident.

On **every** team, superintendent and MBU, show the following information in the detail view.

- Score out of 100, target and gap, work points out of 60, plan points out of 40, comparable prior-period change, trend, period, shift and result status. Use the configured `FGI_SCORE_TARGET`, currently 90 by default. Use native grading states. No invented letter grades, multipliers or experience points.
- Planned, relieved, owed, earned, partial, logged extra, eligible extra, excluded extra and shortfall in labor minutes with readable hours. Show completed, still open, excluded, excused, explained, unexplained and late-posted counts as defined by FOCUS. Link through to the supporting job outcomes, reason categories, review state, blocking dependencies and line numbers. Preserve combinations that are unknown.
- A **How this score adds up** drawer with child rows, share of minutes owed, weighted points, native effect and totals. Show child contributions to their immediate parent and allow tracing a team through its position to its MBU. Offer the last closed shift, credit day, week and selectable period. Keep live pace separate from preliminary and final grades.

### Grading contract

Call the existing `follow.py` functions `totals`, `filled`, `grade` and `points` through the normal results pipeline, `worker/results.py`, `excuses.py`, `api/read.py::pooled`, `api/org.py` and `api/trends.py::effect`. The following is the parity specification. Maintain one authoritative calculation.

```text
Per team per shift
  owed       = planned − relieved
  filled     = min(extra_effort, max(0, owed − earned − part_effort))

At any selected tier, sum the underlying labor minutes and the already-capped filled values
  O          = sum(owed)
  E          = sum(earned)
  P          = sum(part_effort)
  F          = sum(filled)
  work_raw   = 60 × min(O, E + P + F) / O
  plan_raw   = 40 × min(O, E) / O
  score      = FOCUS half-up to tenths(work_raw + plan_raw)
  for_work   = FOCUS half-up to tenths(work_raw)
  for_plan   = FOCUS rounded remainder(score − for_work)
```

When `O ≤ 0`, show **No work owed** with null points. Distinguish this from no records or a real zero. Use the same rounding as Python FOCUS. Never average rounded grades, or recap extra hours after combining teams. A team’s surplus cannot cover a different team or shift.

- **Weighted points** are child unrounded score times child owed minutes divided by parent owed minutes. Sum the unrounded contributions and reconcile to the displayed parent after rounding. Show the denominator. For a child with no work owed, show no grade and no share of credited points.
- **FOCUS effect** is the native signed difference between the parent's grade and its grade with that child removed. Respect nulls where no comparison exists. These effects do not sum to the parent. Label them separately.
- Preserve every existing rule for credited labor, an excused remainder after partial progress, approved versus pending blockers, the same team's prerequisite versus another team's prerequisite, inspections, rejections, cancelled work, carryovers and the 90% shift-segment rule, valid late postings, early completions, visits and reviewer overrides. A revised result must update its ancestors. Never infer an excuse from text.
- For a running shift use `pace.py::teams/together` and `api/turnover.py`, including caps per team, `early` with null pace in the first 30 minutes, `on_time`, `other_jobs`, `behind` and `off_plan`. Use only work due so far and the matching timestamp. Grade closed shifts from published results. Factory economics never enters the grade.

## 9. Verify the results before filming

Build automated tests and run the actual application. These synthetic cases are acceptance checks only. Keep test values out of runtime and recorded results.

| Check | Expected result |
|---|---|
| Different winners | Timed targets Jan 10. At the same hour, A was expected Jan 28 and finishes Jan 18. B was expected Jan 12 and finishes Jan 9. B wins schedule by finishing one day early. A wins recovery with ten days gained and remains eight days late. |
| Separate dates | A Jan 31 FGI finish and Feb 2 delivery appear in different months. Missing customer delivery target excludes only that delivery comparison. A missing delivery event remains unknown. |
| Independent clocks | A Jan 10 opening, Jan 28 prediction and Jan 21 finish at the same hour give 18 planned days, 11 elapsed days and seven recovered. At a flat $60,000/day from Jan 10 with no lag the figures are $1,080,000, $660,000 and $420,000 less. |
| Pricing and repricing | $50,000/day through day seven and $80,000/day thereafter yield $590,000 at ten days and $300,000 at six. Frozen recovery stays $290,000 after a rate revision. Unchanged finish plus changed rates gives zero comparable improvement. Test missing rates, partial days, handoff and no double conversion. |
| Cohorts | A gain of five days and a loss of two give three net. A shared plane counts once. Midweek arrivals cannot rewrite the cup. An unresolved departure cannot earn one. Two on time plus one overdue open among three due give 2/3 attainment. |
| Ranks over time | A ranks first for January. A better February finish moves A to second all time. Searching only A returns January rank 1 and all-time rank 2. Check 1, 1, 3 ties across pages, scoped filters, late corrections and year boundaries. |
| Partial history | A line with a target, verified finish and only a recent forecast contributes to schedule rank and completion count. It has no original-forecast recovery rank or recovery total. A confirmed delivery without a target or forecast still appears on its date. |
| Different starting points | The first prediction was Jan 28. At the start of the week the prediction was Jan 24. Finishing Jan 21 at the same hour means seven days gained since entry and three gained this week. Refreshing or replaying leaves both results unchanged. |
| Corrected event | Correct a Jan 31 finish to Feb 1. January loses the result, February gains it, all-time count stays one and affected ranks reconcile. A separately verified Feb 2 delivery keeps its own date. No repeat celebration. |
| Durability | Simulate simultaneous workers, repeated publication, no viewer at entry, restart, overnight shift, week reset, retention cleanup, backfill, reprice, transfer, withdrawal, reopening and reclosure. One effective outcome, correct prior-period ranks, no duplicate credit or live celebrations. |
| TV and navigation | Nine active aircraft rotate through three pages. Real refreshes, longer labels, lost access, late responses and expired sessions leave no stale data. Replay and record screens do not interrupt ongoing races. Test a confirmed record, a nonwinning close and a fully comparable shared cup. |

- Compare every team, position, MBU and line against the original FOCUS views and read models on the **same version**. Automate these comparisons for native mock data and the separate 55-team test. Include multiple shifts, different MBUs with repeated position names, no results, relief, capped surplus, revised reviews, provisional versus final, stale data, missing rates, band transitions, completed lines, joins, departures, pagination and duplicate team support. Verify all 55 teams are reachable and counted once at the correct grouping level.
- Add unit tests for these numeric checks. With 6,000 planned labor minutes, 600 relieved, 4,320 earned, 180 partial and 360 extra, expect 54 work + 32 plan = 86.0. A fully earned 1,000-minute team with 500 surplus and a 3,000-minute team with 1,500 earned pool to 62.5. The first contributes 25 points and has a +12.5 effect on that position. A second position with 1,000 owed, 500 partial and 500 eligible extra scores 60, giving the combined MBU 62.0. At $60,000/day for the first seven days and $96,000 thereafter, 7.5 late days including handoff cost $468,000. The reference file `parity_cases.json` contains more unit checks. Never feed these test values into the game.
- Exercise the application in a real browser. Inspect screenshots at 1920×1080, 3840×2160 and phone widths. Watch multiple complete loops and a refresh. Verify the animation stays smooth, controls remain available, numbers fit, role and filter changes do not leak stale data, the selected position survives refresh, and repeated visits do not add extra timers. Fix visual and functional issues before filming.

### Posit Connect checks

- Use the existing relative URL helpers in `web/js/core.js` for every fetch and asset, including audio and film links. Test under a non-root prefix such as `/content/test-guid/` as well as locally. Check deep links, reload, back/forward, keyboard and TV mode. Verify the production bundle has all Derby runtime assets and that Derby has no CDN, external font, separate port, cross-origin call, API key, dependency on a developer’s local files or build tool at runtime. Respect Connect sign-in, role controls and timeouts. Keep names, badge numbers and raw notes off a public-facing TV. Support a display setting that conceals currency on the TV without changing authorized drill-down values. This setting is not access control.
- Keep `app.py`, existing requirements and Connect configuration compatible. Preserve the repository's one-process moving demo and normal production worker separation. Document the new in-app links and the existing FastAPI deployment procedure in `docs/POSIT_CONNECT.md`. Inspect or generate a local deployment manifest using the existing project conventions. Confirm the included files and FastAPI entrypoint against the [Posit Connect publishing guide](https://docs.posit.co/connect/user/publishing-cli-apps/). Test the bundle contents, including the new walkthrough. Keep capture tooling and scratch files outside the runtime. Do not publish, schedule jobs, access production, read secrets or push to main.

## 10. Required deliverable · update the actual Walkthrough video

**Make a fresh recording of the finished Derby UI.** Capture the new application flow, then update the MP4, narration, captions, transcript, poster and metadata together. Retain the existing Derby ID, ordinal and links if present. If absent, add one chapter. At the original reference revision the manifest had two introductory films and twelve numbered chapters. Check the working branch before choosing an ordinal. Preserve all unrelated films. A revoice of the old footage, a concept animation or a written script cannot complete this requirement.

1. Inspect `tools/walkthrough/{README.md,script.py,film.py,cut.py}`, `focus_fgi/web/js/pages/tour.js`, `focus_fgi/web/tour/films.json`, the existing chapters and `tests/test_walkthrough.py`. Use `derby`, **Dreamliner Derby**, audience **Everyone**. Link **How to play** from the game to `#/walkthrough/derby` and allow a return to the game.
2. Use fresh disposable `FILM_WORK`, the built-in frozen synthetic filming factory, restricted demo roles and the current app. Select real examples from that run. Match the existing Harper voice, Inter typography, title cards, camera, click indicators and captions. Use the repository's local narration, Playwright Chromium, FFmpeg and FFprobe tooling in development. Record reproducible commands for factory, voice, shoot, cut and install. Verify the combined-film build without overwriting other chapters.
3. Enable motion specifically in the filming context for animated shots. Advance a controlled replay clock while the factory snapshot remains fixed. Capture actual moving sprites, a ghost, hero reactions, a result and leaderboard interactions. Use play events or a compatible motion capture extension. No panning over static mockups. Keep the normal reduced-motion experience intact. Mute arcade audio under narration.
4. Verify the targeted build with an empty work directory. The existing shooter may expect prior metadata and the cutter may leave output in scratch. Add a narrow single-chapter build/install path if needed. Fail on missed browser actions. Compare unrelated files and manifest entries before and after by hash and content.

### Revised shot list

Aim for a clear 90–120 second chapter. Use one aircraft as a thread through the race, detail card and historical results. Start with the practical question “Did we gain time, and did we meet the target?” Show the dates before the calculation. Use a second aircraft where useful to show why the two boards can have different winners. Adapt timings to the actual demo data and leave enough time to read the dates.

| Time | Show and explain |
|---|---|
| 0–12 s | Enter Derby and TV mode. Explain that every aircraft races its own first forecast while the factory keeps running. |
| 12–30 s | Follow one line, its target, ghost and moving estimate. Explain how time recovered differs from on-time performance. |
| 30–48 s | Open the aircraft card. Read the original and current or final dates, durations and estimated delay cost change. Show the source of the change and where a verified delivery date belongs. |
| 48–66 s | Select a hero, follow MBU → position → team → shift and show how work and plan points, capped extra, blockers and weighted contributions explain the native grade. |
| 66–82 s | Show a completed aircraft and its honest result. Explain the weekly shared comparison, an aircraft counted once, and why a shift grade can improve while a forecast slips. |
| 82–108 s | Open **Best schedule performance** and **Greatest comebacks**. Switch month or year. Find the same aircraft in **Delivery & completion history** and show the two actual date fields, the ranks and the record or trend display. Explain any unavailable delivery date. |
| 108–120 s | Return to the ongoing race, show a useful linked FOCUS action and where to reopen the walkthrough. |

Use real synthetic results from the running app. Select a supported replay or a clearly labeled, reproducible synthetic app scenario for events missing in the default film window. Do not alter grades, inject leaderboard results, invent a delivery or stage a win. Demonstrate the actual unavailable state where data is missing. Exercise a legitimate new-record celebration and the shared cup in browser tests even if the filmed period has neither.

### Video acceptance

- Install the numbered MP4, JPG poster and English WebVTT under `focus_fgi/web/tour/`. Register the chapter in `films.json` using the existing `id`, `title`, `audience`, `about`, `seconds`, `file`, `poster`, `captions` and `words` fields. The ordered caption text must match the spoken transcript in `words`. Verify **Read it instead**, the chapter list, navigation, role introductions and combined-film ordering. Ensure exactly one `derby` entry. Replacing a chapter keeps the manifest count unchanged. A new installation adds one.
- Match 1920×1080, 30 fps, H.264 `yuv420p`, AAC and fast start. Keep the regular chapter below 12,000,000 bytes and poster above 5,000 bytes. Preserve existing tests. Inspect the encoded output, actual motion, speech, caption synchronization, ordered cues, legibility and overlays. Check the spoken numbers against the captured application.
- Open **How to play** on the final game screen and play the installed chapter end to end at `#/walkthrough/derby` under a Connect-style prefix with real media requests. Verify seeking, captions, transcript, a status refresh, return to the game and re-entry after reload. Check that the player loads the new chapter even after a previous cut was cached. Confirm other chapters still play.
- Compare SHA-256 of the final encoded MP4, installed MP4 and the full media resource resolved by the app player. They must match. Keep a before/after comparison for any replaced Derby chapter. Review the decoded video and audio and verify the revised scenes. Fix issues, recapture affected shots and recheck the installed result. Keep intermediate footage and combined builds out of the runtime bundle.

## 11. Finish the work and report evidence

Run `ruff check .`, `python -m pytest -n auto`, focused Derby, grading, pricing, persistence, leaderboard, permissions and Walkthrough tests, and browser checks. Follow the checkout's documented equivalents where they have changed. Fix regressions. Update in-app help, data and migration documentation, Connect packaging and the video rebuild instructions.

Include the following in the completion report.

- **Implementation.** State the app and goal revisions, changes, routes, upgrade steps, historical coverage and any missing data sources. Give one reproducible aircraft example with dates, cost comparison, schedule rank and recovery rank. Explain any intentionally unavailable figure.
- **Verification.** Summarize native parity, test results, browser checks, TV screenshots, historical correction checks and Connect prefix checks. Distinguish local tests from a live deployment.
- **Walkthrough.** Provide the exact rebuild commands, in-app playback path, MP4, poster, caption and transcript locations, measured duration, verified media hash and actual playback timestamps for the revised aircraft card, both leaderboards, period change and delivery history. Read timestamps from the installed video. The planned shot list is a guide.
- **Open issues.** Report any untested path or blocker. If a dependency prevents a deliverable, try supported alternatives, preserve completed work and identify the precise gap.

**Finish when both the integrated digital twin and the updated playable Walkthrough have passed their checks.**
