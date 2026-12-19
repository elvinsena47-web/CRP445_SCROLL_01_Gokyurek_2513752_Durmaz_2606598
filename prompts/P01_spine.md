# P01 spine (draft written in P00, 2026-12-19; edit before running)

**Read first:** `AGENTS.md`, `context/ANTI_AMNESIA.md`, `context/PLAN.md`.

## Goal

`story.json` holds the six beats and the claims for this card; no pixels.

## Writable paths

`story.json`, `context/PLAN.md`, `prompts/PROMPTS.md`

## What to do

Beats match the card exactly (names, start, end, line). The anchor's source is the card's line. Decide the `earth.human_ma` source (the starter cites Omo Kibish 0.233 Ma, not on the card): rewrite from the card or drop it, and record the choice in `context/LEDGER.md`. Add our boundary vector (0.34 -> beat 2) as a note in PLAN, not in the card file.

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

Gate: `node tools/vectors.mjs` ends with `All vectors pass.`. Evidence: paste the output under the P01 entry in `prompts/PROMPTS.md`. Tick the P01 box in
`context/PLAN.md`, fill the outcome of the dated entry in `prompts/PROMPTS.md`,
and stop. Commit message: "P01 spine".
