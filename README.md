# Dreamliner Derby · Race to Plan

A cooperative aircraft scheduling game for integration into FOCUS FGI. The aircraft race their opening forecasts. The Hangar Heroes represent the positions helping the fleet.

![Dreamliner Derby on a factory display](reference/factory.png)

## Give this to Codex

1. Start a Codex task in the **FOCUS_FGI_OPUS5.6** application repository.
2. Paste the [integration instructions](CODEX_START.md). This repository supplies the design, artwork and acceptance tests.
3. If the task cannot read both repositories, attach [the integration kit](https://raw.githubusercontent.com/JaredVogler2/Concept_2D_1/74465b18f3b135e44bdbf31d49244025e93e013b/Dreamliner_Derby_Codex_Kit.zip). It contains the complete specification, art modules, test cases and three reference pictures.

The expected result is a native FOCUS page, a full-screen TV view and a new narrated chapter inside the application's existing Walkthrough. This repository contains the handoff materials. The game and chapter are to be built and tested in FOCUS.

## Integration files

| File | Purpose |
|---|---|
| [Build prompt](Dreamliner_Derby_Codex_Prompt.md) | Requirements for the game, grade and cost calculations, Posit Connect, validation and walkthrough production |
| [Artwork guide](ART_NOTES.md) | How to render the characters, jets, coast and shared cup |
| [Original Canvas modules and audio](art/) | Browser-side artwork and optional 42-second soundtrack |
| [Scoring and cost examples](parity_cases.json) | Synthetic unit checks for aggregation, effective extra credit, null results, rounding and stepped late charges |
| [Visual references](reference/) | In-flight view, shared trophy and factory TV framing |

The kit at commit [74465b1](https://github.com/JaredVogler2/Concept_2D_1/commit/74465b18f3b135e44bdbf31d49244025e93e013b) has SHA-256 `08be257c7206b220d1d87d6bd3ba961bdd6e30a016c6390a7deb6be1347d8ef4`.

## Watch the original concept

| File | What to look for |
|---|---|
| [Factory setting](concept-demo/Dreamliner_Derby_Factory.mp4) | How the TV looks from the shop floor |
| [Direct TV feed](concept-demo/Dreamliner_Derby_TV.mp4) | Full race, forecast updates, reactions and victory ceremony |
| [Interactive prototype](concept-demo/Dreamliner_Derby.html) | Download and open in a browser. Select an aircraft, a hangar or a team. Press A for the fleet or 0–3 for positions. |

The two 42-second videos and the clip embedded in the HTML are compressed review copies. All examples use fictional data. The 55-team prototype illustrates the intended four-position layout. The integrated page must preserve the running FOCUS demo and read its actual hierarchy, grades, scheduler output and line-level costs. Validate the larger roster separately. Keep these concept demos outside the deployment bundle and record the tutorial from the completed FOCUS page.

![Shared Fleet Cup](reference/fleet_cup.png)
