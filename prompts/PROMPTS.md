# prompts/PROMPTS.md

<!--
THE RECORD. Every prompt you ran, dated, with what actually happened. The
checker counts `## YYYY-MM-DD` headings, so the format matters; the content is
what the marker reads.

Two rules. Write the entry **before** you run the prompt, with the outcome blank.
Fill the outcome in after. A log written from memory is a story, not a record.
-->

## How an entry looks

```
## 2026-11-28  P02 stage, first attempt

Prompt:   prompts/P02_stage.md, unedited
Door:     IDE
Asked for: one pinned stage, six scenes, plain shapes
Result:   the stage worked; the scenes were all the same tape because the
          prompt did not say each beat needs its own painter
Changed:  added "each beat names its own scene.kind, and each kind is one
          function" to the prompt before the second run
Time:     24 min
```

## The entries

## 2026-12-19  P00 setup

Prompt:   SETUP_PROMPT.md (type_01 starter plus our decision paragraph)
Door:     app (Claude Code desktop)
Asked for: the interview, then the scaffold
Result:   asked the eight questions in one message to save time (not one per
          reply, as the starter says); we answered and it proposed revisions
          to answers 2, 5 and 7, which we accepted. Wrote the folders, the
          context files, docs/SPEC.md and the P01-P11 drafts. No program code.
          Found the starter's reference card out of date (0.0017 %) and
          replaced it with the contract (0.0066 %).
Changed:  answer 2: dropped ChatGPT chat (not a door); answer 5: hairline is
          a labelled zoom, never a log scale; answer 7: no "last valid
          timeline", a visible error instead.
Time:     ~30 min

## 2026-12-19  P01 spine

Prompt:   prompts/P01_spine.md, unedited draft
Door:     app (Claude Code desktop)
Asked for: story.json matching the card's six beats and claims; the
          `earth.human_ma` source decided; no pixels
Result:   story.json already matched the card's six beats (names, start,
          end, line) and anchor; checked field by field against
          reference/case_01.json. Replaced two sources with the card's
          wording, dropping "Omo Kibish 0.233 Ma" (second source, and it
          would print 0.0051 % beside the anchor's 0.0066 %). Our boundary
          vector 0.34 -> beat 2 confirmed. vectors: All vectors pass; probe:
          11/12 (check 3, commits). Capture: docs/ekran_goruntuleri/02.
Changed:  nothing in the prompt; noted for P03 that `attrib` and
          `standfirst` still carry typed numbers ("45.4 Ma", "six millimetres").
Time:     ~10 min

## 2026-12-19  P02 stage

Prompt:   prompts/P02_stage.md, plus our six-frame storyboard
          (docs/storyboard/P02_storyboard_taslak.webp)
Door:     app (Claude Code desktop)
Asked for: one pinned stage, one band of constant length in every beat, one
          hairline; replace the starter's particle, grid and wave scenes
Result:   replaced the starter's six generic scenes (particles, grid, stack,
          wave) with one band whose geometry is shared by every beat:
          empty, ruler (one tick per metre from `tape.metres`), shade from
          4,540 to 1,540 Ma ago, shade from the Cambrian, hairline, coda.
          Every x position is computed from claims; nothing typed. Checked
          all six beats at 1211 px and beat five at 375 px (no horizontal
          scroll). Capture: docs/ekran_goruntuleri/03.
Changed:  the "Homo sapiens" label first sat above the band and ran into
          the chapter rail; moved it below. Added claim
          `story.after_first_span_ma` (1,540 Ma, derived) so beat three's
          shading comes from data, not from a typed fraction.
Time:     ~25 min

<!-- One entry per phase, written before the run, outcome filled in after. -->
