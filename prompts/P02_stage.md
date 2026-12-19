# P02 stage (draft written in P00, 2026-12-19; edit before running)

**Read first:** `AGENTS.md`, `context/ANTI_AMNESIA.md`, `context/PLAN.md`.

## Goal

One pinned stage, one scroll driver, six scenes, plain shapes. Sketch the six frames on paper first.

## Writable paths

`src/app.js`, `styles/stage.css`, `index.html`, `story.json` (scene fields only), `docs/screenshots/`

## What to do

Each beat names its own `scene.kind`; each kind is one function. The stage is one linear band; the human hairline is a marker. Progress is derived from scroll position on every frame, never stored. `src/engine.js` decides the beat; `src/app.js` only draws.

## The card

Card (case 01, verbatim): claim `earth.present_share` = `0.0066` `%`,
source "CGMW 2023 chart; Homo sapiens 0.300 Ma against 4,540 Ma". Dataset: the
IUGS/CGMW 2023 chronostratigraphic chart. Beats and shares: Cold open 0.14,
The ruler 0.20, The first three billion 0.18, The explosion 0.16, The last six
millimetres 0.18, Coda 0.14 (contiguous, sum 1.000). Vectors: 0.00->0,
0.64->3, 1.00->5. Legal scene: one proportional band, one hairline, one
typeface; no map, no photograph. Trap: a logarithmic timeline labelled linear.

## Rules

Forbidden in this phase and every phase: typing a story number into
`index.html`, `src/app.js` or `styles/stage.css` (every number is a claim in
`story.json`); adding a second data source; adding a framework, CDN, remote
font or any remote URL. Touch only the writable paths below. Do one phase only.

## Done when

Gate: `node tools/probe.mjs .` (checks 6-11 pass). Evidence: six frame captures in `docs/screenshots/P02_*.png`. Tick the P02 box in
`context/PLAN.md`, fill the outcome of the dated entry in `prompts/PROMPTS.md`,
and stop. Commit message: "P02 stage".
