# context/PLAN.md

<!--
STATE. Where we are, right now, and what is next. Update this file at the start
of every phase, not at the end. A plan written after the work is a report.

One unchecked box per phase. The first unchecked box is the current phase, and
`context/ANTI_AMNESIA.md` tells a fresh session to find it.
-->

**Case 01 — The 4.5-Billion-Year Clock**
**Anchor claim:** `earth.present_share` = `0.0066` `%`

## The twelve phases

- [x] **P00 setup** — SETUP_PROMPT.md authored, interview answered, scaffold approved
- [x] **P01 spine** — `story.json` with six beats and one claim; no pixels
- [x] **P02 stage** — one pinned stage, one scroll driver, six scenes, plain shapes
- [x] **P03 data** — every numeral bound to a claim; audit empty
- [x] **P04 type** — scale, measure, weight, one accent colour
- [x] **P05 motion** — what moves, how far, how fast, what never moves
- [x] **P06 craft** — composition, rhythm, 320 px, 1440 px, six captures per width
- [x] **P07 claim check** — anchor recomputed by hand and compared
- [ ] **P08 performance** — bytes under budget, no long task over 100 ms
- [ ] **P09 accessibility** — keyboard path, focus order, contrast, text route
- [ ] **P10 harden** — break it on purpose; write the recovery files
- [ ] **P11 package** — twelve checks, receipt, four-minute defence
  - [x] **Before packaging:** hand-drawn storyboard photographed on
        19.12.2026 (`docs/storyboard/P06_storyboard_el_cizimi_defter.webp`);
        placeholders removed. Redraw only if a frame changes after P07
        (see `docs/storyboard/CIZIM_REHBERI.md`).

## Gates

| gate | command | reads |
|---|---|---|
| vectors | `node tools/vectors.mjs` | the card's three vectors |
| probe | `node tools/probe.mjs .` | the twelve checks |
| budget | `wc -c ...` | first load under 6 MB |

A gate is `PASS` only when you ran it and saw it pass. `NOT_RUN` is honest.
`BLOCKED` needs the reason written here, not in a message.

## Next action

`P08` (IDE door, Codex in VS Code): run `prompts/P08_performance.md`. Measure
first-load bytes and the longest task while scrolling; change only what the
measurement says.

Our own boundary vector (not in the card file): progress 0.34 -> beat 2.
Verified in P01: `beatAt(beats, 0.34) = 2`.

## Risks, in the order they will bite

1. **Check nine.** A number typed into a caption instead of a claim. This is the
   first failure every pair hits and the hardest to see later.
2. **The share arithmetic.** Beat spans must be contiguous and sum to 1.000. Do
   not round the ends to two decimals and expect them to meet.
3. **The scene painter.** Each scene is your code. The starter's six are shapes,
   not designs, and a map or a chart is a real piece of work. Budget a day.
4. **The 320 px layout.** Design the type scale first, or you will write a
   second stylesheet and let it drift.
5. ~~**A second source in the starter.**~~ Resolved in P01 (LEDGER). `earth.human_ma` cites "Omo Kibish dated
   0.233 Ma", which is not on the card and disagrees with the 0.300 Ma the
   anchor uses. Decide in P01: rewrite the source from the card, or drop it.
6. **The sub-pixel hairline.** 6.6 mm of a 100 m tape is far below one pixel.
   Any close-up must be labelled as a zoom of a linear scale, never as a new
   scale (the card's trap).
7. ~~**Typed numbers in `attrib` and `standfirst`.**~~ Resolved in P03; the audit now refuses them. "1 m of tape = 45.4 Ma"
   and "six millimetres" are printed text, not claims. Bind or reword in P03.
8. ~~**Rail over the band (from P04).**~~ Resolved in P06. At 1000 px
   only the meter remains, below the band and clear of "Today".
