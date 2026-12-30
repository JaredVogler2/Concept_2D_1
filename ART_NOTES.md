# Original artwork for the in-app Dreamliner Derby page

Give Codex this directory with `Dreamliner_Derby_Codex_Prompt.md` while it is working in `JaredVogler2/FOCUS_FGI_OPUS5.6`. The supplied material is an implementation aid for the page and its Walkthrough chapter. There is no second app to deploy.

## What to use

The `art` directory contains original Canvas 2D ES modules adapted from the race animation. They use the browser DOM and require no package install. Preserve their relative imports. Copy or adapt only the modules needed by the native FOCUS page, for example under `focus_fgi/web/js/derby/art/`. Load those assets when the page is needed. The rendering code contains no FOCUS data or scoring model.

| Module | How to use it |
|---|---|
| `draw.js` | `surface(width, height)` returns [canvas, context] with image smoothing off. `word(context, text, x, y, width, height, color)` draws uppercase arcade lettering, with x at center and y at the top. Use semantic HTML for dynamic details, names, units and accessibility. |
| `coast.js` | `coast(context, seconds)` paints the animated Charleston skyline on a 640 × 200 surface. Pass a value between 0 and 29. For longer sequences, map elapsed scene time into this range and transition before resetting. Scale the surface onto the flight area. |
| `planes.js` | `jet(context, style, noseX, centerY, width, seconds, pitchDegrees, gear)` draws a widebody. Styles 0–3 are cyan, gold, red and violet. Try a pitch of 3 degrees and gear of 0. For a ghost, draw to a transparent surface first and composite that surface at reduced opacity. |
| `actors.js` | `hero(context, style, x, feetY, height, seconds, mood)` draws one articulated robot. Styles 0–3 are Rivets, Sparks, Turbos and Bolts. Moods include `idle`, `focus`, `worried`, `clap` and `cheer`. `trophy(context, x, y, size, seconds)` draws the shared cup. Use the shared cup between all heroes for a fleet win. |
| `arcade.m4a` | Original optional 42-second stereo game audio. Default to silent TV mode. Start only on explicit request, stop when leaving, and mute during the narrated Walkthrough. |

Style indices are visual choices. Keep roster identities and grades in the FOCUS view model. Never use colors to imply a particular team owns a line.

## Visual references

- `reference/flight.png` shows the skyline, ghost planes, dated labels and hangar composition.
- `reference/fleet_cup.png` shows the shared award and simultaneous celebrations.
- `reference/factory.png` shows the intended viewing distance. The live page should fill the screen with game content.

The reference numbers are from an earlier illustrative race. Ignore them in the application and in the new film. Keep these pictures, prompts and acceptance examples out of the runtime bundle. `parity_cases.json` holds unit-test inputs and expected outputs only.

