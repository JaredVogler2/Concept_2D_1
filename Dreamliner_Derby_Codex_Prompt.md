# Codex build prompt | Dreamliner Derby in FOCUS FGI

Work in the existing private repository [JaredVogler2/FOCUS_FGI_OPUS5.6](https://github.com/JaredVogler2/FOCUS_FGI_OPUS5.6). Implement **Dreamliner Derby — Race to Plan** with **Hangar Heroes** as a native, read-only, gamified digital twin of FOCUS. After the feature works, use the running FOCUS application to produce, narrate, caption and install a new **Walkthrough** film explaining the game. Deliver both in the same change and the existing Posit Connect deployment bundle. Continue through implementation, visual review, testing and film production. A design, script, storyboard or render command alone leaves the task unfinished.

## 1. What someone on the floor should understand

Within five seconds, a passing employee should know which aircraft moved earlier or later, what changed in the fleet's projected late cost, and how the shop is doing against its execution target. Within two selections they should be able to inspect a line or find their position and its teams.

The opponent is the opening schedule. Each aircraft follows its own FOCUS forecast. Each superintendent position can support several aircraft. Their heroes react to execution and handoffs. All positions can win together. A superintendent who helps a different position recover a costly aircraft should see the contribution recognized when the records support it. Never assign dollar savings or blame from a score, a timestamp coincidence or a team appearing on an aircraft.

## 2. Integrate into the existing application

- Use a feature branch or the assigned task worktree in this repository. The reference revision is `275caae710d13719a711cff8c026603b5552e9e0`. Inspect the checked-out version, record its SHA and adapt to verified changes. Preserve unrelated work. Read `AGENTS.md`, applicable steering, `docs/DECISIONS.md`, `docs/HOW_IT_WORKS.md`, `docs/POSIT_CONNECT.md`, `docs/SECURITY.md` and `tools/walkthrough/README.md` before editing.
- Extend the existing FastAPI `app:app` and its bundled Preact/HTM interface. Register **Dreamliner Derby** under **More → Results**, using `#/derby` and `#/derby?tv=1`. Give it a page title, accessible heading, help, standard area filters and a route back to the originating FOCUS view. Preserve role start pages and shortcuts. Inspect `focus_fgi/web/js/main.js`, `core.js`, `pick.js`, `chart.js` and `pages/{org,follow,plan,trends,tour}.js`. Follow local conventions, including how scoped URLs are restored.
- Ship one application, one origin, one authentication flow and one deployment. No standalone game, second database, separate service, iframe, embedded recording for gameplay, new scheduler, browser-side solver or fork of grading and pricing. Keep the existing Connect entrypoint, worker ownership, settings, health checks, permissions and content security policy intact. Never expose sensitive fields through static files.
- Prefer existing read services and APIs. If the page needs an efficient snapshot or history join, implement a small authenticated, read-only endpoint under `/api/v1/derby` using existing services, permissions, response envelopes and tests. No per-team or per-aircraft request fan-out at startup. Do not alter source records, decisions, planner objectives, scores, official cost history or production schedules.

## 3. Use the exact FOCUS factory

The existing FOCUS demo and Derby must observe the **same running factory, published plan revisions, shift results, clock and history**. Open them side by side and compare identical snapshots. Do not generate a parallel factory from the same random seed. The solver is time-limited and independent runs can differ.

| Concern | Start with these source files and reads |
|---|---|
| Demo, chronology and history | `focus_fgi/data/demo.py`, `worker/play.py`, `worker/past.py`, `GET /api/v1/status` and `/shifts` |
| Roster and execution | `api/scope.py`, `api/org.py`, `/org`, `/pace`, `/results`, `/results/over-time` and `/results/{shift_id}` |
| Schedule | `engine/model.py`, `engine/search.py`, `api/read.py`, `/fleet`, `/fleet/{aircraft}`, `/compare` and authorized job reads |
| Economics | `worker/costs.py`, `worker/finals.py`, `api/trends.py`, `api/finals.py`, `/costs` and `/finished` |

Paths above are relative to `focus_fgi/` and `/api/v1` where abbreviated. Verify query names, units and shapes against the checkout.

**Roster fidelity matters.** At the reference revision, seed 11 generates 34 source aircraft, 18 team codes across three shifts, and one FGI MBU. Position 1 covers Structures and Interiors, Position 2 Systems and Electrical, and Position 3 Test and Quality. Only eligible aircraft race. Stock demo mode must reproduce those facts from FOCUS, including the distinction between source records and eligible racers. Keep ineligible lines in the searchable aircraft view. Scaling the demo changes volume.

Support the intended **55 teams under Positions 0, 1, 2 and 3** through the same dynamic hierarchy. Exercise it with an isolated, clearly labeled automated test fixture using real FOCUS result processing. Leave the stock seed, roster and UI defaults intact. Use a supplied authoritative roster when available. Never fabricate Position 0, relabel native teams, or force a 14/14/14/13 split into stock data. Handle multiple MBUs, repeated position labels and unassigned units.

Use the native factory clock and credit day, including third shift crossing midnight. Label synthetic history via `made_up_before`. Keep plan ID, shift, data version and as-of time coherent. Follow the existing status refresh cadence, discard mixed-version responses and adopt updates between replay scenes. If startup, stale data, expired access, missing history or a revised plan interrupts playback, show the true state and recover safely. No fake movement to fill gaps.

## 4. Build a race someone wants to watch again

Use original, crisp pixel art in a 16:9 Charleston sunset setting. Include the harbor, cable-stayed bridge, parallax, animated Dreamliner-style aircraft, softly glowing trails, moving fans, hangar doors, warning lights, robot mechanics, flags and a shared gold cup. If the companion kit is present, read `ART_NOTES.md` and reuse its original browser Canvas modules. The reference images describe visual style only. Rebuild all live labels, counts, amounts and interactions from today's FOCUS data. If the kit is absent, draw equivalent original sprites locally.

- **TV mode** fills the viewport without surrounding app chrome. Include the title, demo or live state, update time, MBU score against target, fleet cost and movement, a visible roster count and page indicator. Aim for 1080p and 4K legibility across a hangar. Use a few large numbers, high contrast and text alongside direction arrows. Mute by default. Avoid rapid flashes, tiny tables and forced audio.
- **One replay** lasts about 42 seconds. Open on the frozen plan and countdown. Play successive real schedule snapshots in order. Call out the most meaningful evidenced changes. Finish with a concise economic reconciliation, then a 7–10 second shared result ceremony. Keep actual dates and timestamps visible. Show the checkered marker as a forecast milestone. Only a recorded completion earns a finished flag.
- **Aircraft lanes** show up to four lines at a time. Use stable lanes, rotate all eligible aircraft without omission, and display page and fleet counts. The projected economic result covers the entire selected fleet. A translucent ghost marks each line's opening forecast. A solid jet pulls ahead for an earlier finish and drops back for a later finish. Map signed time differences consistently to distance, label the actual delta and handle extreme values without clipping the label. The scenery can scroll while a forecast holds steady. Avoid arbitrary overtakes and random scoring.
- **Hangar Heroes** occupy a separate row. Use Rivets, Sparks, Turbos and Bolts as configurable mascot identities, always beside the actual position name and score. A hero focuses during live work, signals a verified constraint, claps for recovery and celebrates a qualifying result. Tie every expression to a documented FOCUS state. Keep aircraft colors independent of team ownership. Multiple heroes may support one line. Make no public individual rankings.
- **Interactive mode** lets someone pause, scrub, replay, switch period or shift, enter TV mode, select an aircraft, or select a hero. Support pointer, touch, keyboard, focus return, Escape, a TV remote's arrows and Enter, and reduced motion. Numeric shortcuts must resolve to real position labels. Returning from a detail view restores the exact replay position and filters. Provide a text and table equivalent outside Canvas.

Use a controllable animation clock for deterministic replay and filming. Separate data time from frame time. Limit redraws, unload listeners and timers on navigation, pause offscreen animation and bound caches for all-day displays.

## 5. Show the complete grade at every level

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

## 6. Make each line number economically traceable

Key aircraft by stable FOCUS aircraft ID. Display `line_number` as a string, preserving leading zeros. Every scoped aircraft is searchable, including blocked, future, unpriced, finished and departed records. Map each eligible open line to one jet, regardless of how many teams, shifts or jobs touch it.

**Selecting a line** opens its FOCUS forecast timeline, the event that sets the date, critical jobs, holds and supplier dates, supporting teams and their position/MBU, and an itemized economic explanation. **Selecting a team** shows its assigned work across lines and direct links back to those timelines. Distinguish confirmed assignments, prior contributions and possible trade coverage. Include links to native Aircraft, Teams, Results and Costs with context intact.

| Line detail | Required behavior |
|---|---|
| Dates | Show scheduled and original 744 where available, pricing basis and effective due time, opening, previous and latest forecast, change in hours/days, and actual last-job finish when known. Use FOCUS eligibility. Label the prediction “Forecast work finish.” Only show customer delivery when a verified source defines that milestone. |
| Terms | Use the resolved FOCUS basis, fixed date where applicable, `days_after`, `handoff_minutes`, stepped rate bands, currency and estimated status. Honor aircraft terms first and FOCUS customer/model estimates where supplied. Preserve unknown rates. |
| Price | Show late duration, effective rates by band, accrued `run_up`, daily exposure, remaining projection and total projected late cost, opening and previous values, signed changes, and finished cost against forecast. Use native values at matching times. Avoid adding accrued dollars to a total that includes them. |
| Reliability | Show blocked jobs, unpriced lines, horizon limits and `left_out` exposure. A null `finish_at` with `least_at` means an earliest possible finish. Even if FOCUS priced that lower bound, mark it “At least” and withhold a definitive finish or win. A missing estimate never becomes zero. |
| Explanation | Use `/compare` for the preceding shift and the native history for longer comparisons. Distinguish work movement, new rework, supplier changes, revised due dates/rates, changed coverage, new entrants, confirmed finishes and departures. If evidence identifies no cause, show “Reason unconfirmed.” |

Use `engine/model.py::lateness/price` and the worker’s units and rounding. The engine integrates minutes across rate bands. `worker/costs.py` divides its raw price by 1,440 for currency. Published amounts are already converted. Do not divide those again or round late days before pricing. Use the scheduler's published plan. Priority weights, search scores, hypothetical what-if gains, and missed-job risk are different measures. For missed-work exposure use the native worst job once per aircraft per shift rule.

### Decide the shared result

1. Offer **Since last shift**, **Daily race** and **Weekly Fleet Cup**. Freeze an identified opening plan, time, terms, scope and set of eligible aircraft for each round. Use the prior published shift, first retained plan of the credit day, or first retained plan of the FOCUS week, respectively. If the true opening plan is unavailable, say so or start an explicitly labeled shorter comparison. Never quietly move the starting line at refresh. Daily cost history keeps the last shift of each credit day. Do not reconstruct fictitious intraday plans from it.
2. Report the current native FOCUS fleet total alongside a separate **same-aircraft comparison**. For each opening aircraft compare the opening forecast with the latest projection or its confirmed finished cost. Count each exactly once. Use `Δ = latest − opening`. Negative is favorable. Explain how current fleet composition differs, including new arrivals, finished lines, departures and work transferred to another position. The native growing `together` series is distinct from the frozen race.
3. Show comparable coverage, unresolved counts and dollars separately. Reconcile prices to native FOCUS totals and show any difference in scope. A line leaving without a confirmed finish cannot generate savings. Flag repriced, undated, missing or otherwise noncomparable lines and withhold the cup if the baseline cannot be reconciled. Show estimates as estimates. Neither reduced projected cost nor a faster forecast is booked savings.
4. On a complete comparable round, lower projected cost earns one shared cup. A tie, higher cost or incomplete round gets an honest hold, recovery or waiting scene. A favorable round can still have late aircraft. Display both facts. Show the MBU's target outcome separately. Calculate a streak from consecutive finalized shifts at or above target within the chosen team, position or MBU. A period without a grade earns no additional streak credit. A replay never advances a streak or modifies FOCUS data.

## 7. Prove the integration works on the Posit Connect deployment path

- Use the existing relative URL helpers in `web/js/core.js` for every fetch and asset, including audio and film links. Test under a non-root prefix such as `/content/test-guid/` as well as locally. Check deep links, reload, back/forward, keyboard and TV mode. Verify the production bundle has all Derby runtime assets and that Derby has no CDN, external font, separate port, cross-origin call, API key, dependency on a developer’s local files or build tool at runtime. Respect Connect sign-in, role controls and timeouts. Keep names, badge numbers and raw notes off a public-facing TV. Support a display setting that conceals currency on the TV without changing authorized drill-down values. This setting is not access control.
- Keep `app.py`, existing requirements and Connect configuration compatible. Preserve the repository's one-process moving demo and normal production worker separation. Document the new in-app links and the existing FastAPI deployment procedure in `docs/POSIT_CONNECT.md`. Inspect or generate a local deployment manifest using the existing project conventions. Confirm the included files and FastAPI entrypoint against the [Posit Connect publishing guide](https://docs.posit.co/connect/user/publishing-cli-apps/). Test the bundle contents, including the new walkthrough. Keep capture tooling and scratch files outside the runtime. Do not publish, schedule jobs, access production, read secrets or push to main.
- Compare every team, position, MBU and line against the original FOCUS views and read models on the **same version**. Automate these comparisons for native mock data and the separate 55-team test. Include multiple shifts, different MBUs with repeated position names, no results, relief, capped surplus, revised reviews, provisional versus final, stale data, missing rates, band transitions, completed lines, joins, departures, pagination and duplicate team support. Verify all 55 teams are reachable and counted once at the correct grouping level.
- Add unit tests for these numeric checks. With 6,000 planned labor minutes, 600 relieved, 4,320 earned, 180 partial and 360 extra, expect 54 work + 32 plan = 86.0. A fully earned 1,000-minute team with 500 surplus and a 3,000-minute team with 1,500 earned pool to 62.5. The first contributes 25 points and has a +12.5 effect on that position. A second position with 1,000 owed, 500 partial and 500 eligible extra scores 60, giving the combined MBU 62.0. At $60,000/day for the first seven days and $96,000 thereafter, 7.5 late days including handoff cost $468,000. If supplied, `parity_cases.json` contains more unit checks. Never feed these test values into the game.
- Exercise the application in a real browser. Inspect screenshots at 1920×1080, 3840×2160 and phone widths. Watch multiple complete loops and a refresh. Verify the animation stays smooth, controls remain available, numbers fit, role and filter changes do not leak stale data, the selected position survives refresh, and repeated visits do not add extra timers. Fix visual and functional issues before filming.

## 8. After the game works, produce its actual Walkthrough chapter

This is a second required deliverable. **Record the finished feature inside FOCUS.** Make a concise, narrated chapter for someone seeing it for the first time. Aim for approximately 90–120 seconds, with the existing voice, title card, click indicators, zooms, captions and readable transcript. Use plain shop-floor language and demonstrate the actual numbers visible in the captured synthetic factory.

1. Read `tools/walkthrough/{README.md,script.py,film.py,cut.py}`, `focus_fgi/web/js/pages/tour.js`, `focus_fgi/web/tour/films.json` and `tests/test_walkthrough.py`. Append a chapter to `CHAPTERS` with stable ID `derby`, title **Dreamliner Derby** and audience **Everyone**. Keep existing chapter filenames and role introductions stable. Link **How to play** from Derby to `#/walkthrough/derby` and supply a way back to `#/derby`.
2. Use a fresh, disposable `FILM_WORK`. Use the built-in frozen synthetic filming factory and restricted demo roles. The standard film factory generates 24 shifts. Keep any previously recorded factory and scratch assets separate. Select an informative real comparison from that run. Check every narrated date, line, score and dollar against it. Only use synthetic data. Never manipulate a grade or manufacture a victory to suit the story.
3. Use the existing local narration and production tools, including the Harper voice, Playwright Chromium, Inter, FFmpeg and FFprobe. Install filming dependencies only in the development environment. Inspect tooling before running the `factory`, `voice`, `shoot`, `cut` and `whole` stages of `python tools/walkthrough/film.py`. Provide and run an exact reproducible command sequence from a clean checkout.
4. The existing camera requests reduced motion and normally holds screenshots. For the race segment, enable motion within that recording context only. Sample the actual running page at controlled replay times and use the cutter's play events or a compatible motion capture extension. Keep the underlying FOCUS snapshot frozen while animation advances. Show movement of jets, ghosts, hero reactions and the ending. A pan across a still or the previous concept MP4 cannot serve as the demonstration.
5. Preserve the existing films. Check the current targeted build behavior. At the reviewed revision `shoot derby` assumes prior work files, `listing()` can rewrite existing metadata and posters, and `cut derby` may leave assets only in scratch unless every chapter has been made locally. Add a narrow, repeatable single-chapter build/install path if needed. It must work with a clean work directory, preserve existing files, timing, ordering and entries, and fail on missed browser steps. Verify by comparing before/after hashes and manifest entries.

### Required walkthrough story

| Approximate time | Demonstration |
|---|---|
| 0–12 s | Open More → Dreamliner Derby. Explain the shared goal and how to enter factory TV mode. |
| 12–34 s | Show the countdown and a moving forecast against its ghost. Explain the difference between recovering time and actually meeting the due date. |
| 34–56 s | Select a real demo line. Trace the opening and current finish, what changed, its rates, accrued and remaining costs, and its contribution to the fleet change. |
| 56–84 s | Follow the supporting work to an MBU, position, team and scored shift. Expand the 60/40 calculation and explain how eligible minutes, extra work, weighted points and an excused blocker affect the result. |
| 84–104 s | Explain how a team can execute well while a supplier delay increases cost. Show a shared aircraft counted once, reconcile the fleet result and play its true ceremony or recovery scene. |
| 104–120 s | Show the next useful action in native FOCUS, return to the race, and show where viewers can reopen the Walkthrough. |

Adapt pacing to what the app actually shows. Demonstrate at least one actual line and one actual team from the same mock factory. Explain a hypothetical example as hypothetical if the selected plan lacks that event.

### Film acceptance

- Install the numbered MP4, JPG poster and English WebVTT under `focus_fgi/web/tour/`. At the reviewed revision the next regular chapter is `13-derby`. Use the next correct ordinal on the current branch. Register the exact ID, title, audience, description, measured duration, filenames and full spoken text in `films.json`. Ensure the normal chapter list, **Read it instead**, next/previous behavior and combined-film build all work.
- Match current conventions for 1920×1080, 30 fps, H.264 `yuv420p`, AAC and fast start. Keep the regular chapter below 12,000,000 bytes and poster above 5,000 bytes. Preserve clarity by tuning encoding and shot length. Never weaken the tests. Check ordered, nonoverlapping cues against the audio and transcript, real decoded motion, screen legibility, narration timing and no cropped overlays.
- Play the installed chapter from the real Walkthrough page without the recorder's blank-video interception. Check playback and seeking under the Connect-style prefix, including through a status refresh. Confirm all pre-existing chapters still work. Keep the combined film and intermediate footage in ignored scratch space.

In the walkthrough, verify the displayed outcome against the actual comparison. Also exercise the shared trophy on an eligible, fully comparable synthetic win in browser tests. Preserve the honest result in the filmed run even if the fleet lost ground.

## 9. Completion report

Run `ruff check .`, `python -m pytest -n auto`, focused grading, cost, Derby and walkthrough tests, and browser checks. Fix regressions. Update the relevant help, deployment and filming documentation. Provide the integrated game and TV routes, Walkthrough link, final MP4/poster/captions paths, build commands, tested revision, evidence of score and line-cost parity, tests run, scope of browser/Connect testing and any unresolved issue. Distinguish a local prefix test from a deployment on a live Connect server. If an actual dependency blocks rendering, exhaust supported local alternatives, retain completed work and report the exact blocker. Never mark the film complete without a playable chapter.
