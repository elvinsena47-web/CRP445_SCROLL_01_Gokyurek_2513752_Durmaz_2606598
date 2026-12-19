# P11 package (draft written in P00, 2026-12-19; edit before running)

**Read first:** `AGENTS.md`, `context/ANTI_AMNESIA.md`, `context/PLAN.md`.

## Goal

Twelve checks, the receipt, the four-minute defence.

## Writable paths

`README.md`, `docs/TEAM.md`, `context/PLAN.md`, `docs/evidence/`

## What to do

Run the final checks in the IDE door, not the app. Rehearse the six live edits (a claim value, a source, a beat line, a scene) and show the consequence on stage and in the text route.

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

Gate: `node tools/probe.mjs .` exit code 0. Evidence: `docs/evidence/P11_probe.txt`. Tick the P11 box in
`context/PLAN.md`, fill the outcome of the dated entry in `prompts/PROMPTS.md`,
and stop. Commit message: "P11 package".
