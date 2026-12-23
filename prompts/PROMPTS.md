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

## 2026-12-19  P03 data

Prompt:   prompts/P03_data.md, unedited draft
Door:     app (Claude Code desktop)
Asked for: every numeral on the page bound to a claim; the typed numbers in
          `attrib`, `standfirst` and the meta description removed; our
          rejection (shares not summing to 1.000) built and tried
Result:   added two derived claims (`tape.ma_per_m` 45.4 Ma, `tape.human_mm`
          6.6 mm) and `{claim.key}` templates for attrib/standfirst, filled
          through formatClaim(). The engine audit now refuses (a) a typed
          digit in attrib or standfirst, (b) a beat share that does not match
          its span, (c) shares not summing to 1.000. Removed "/ 26" and the
          wrong "last three centimetres" from the markup. Tried the refusal:
          share 0.14 -> 0.15 gave vectors FAIL, probe 6 and 9 FAIL, and a
          page with no stage showing title, question and the broken rule
          (docs/ekran_goruntuleri/04). Restored; all vectors pass.
Changed:  the first refusal screen left "Case" blank; the case number is
          now set before refusing.
Time:     ~30 min

## 2026-12-19  P04 type

Prompt:   "Read prompts/P04_type.md and carry it out exactly." (draft unedited)
Door:     IDE (Codex in VS Code)
Asked for: one type system (system font stack), a scale that works at
          375 px, one accent colour
Result:   Codex changed only `styles/stage.css`: system font stack (one
          typeface), a five-step scale (label, step, lede, figure,
          display) with clamp(), weight 600 for display, one accent
          (#D8A24A; removed --accent-soft, --alert, --ink-faint), and a
          375 px masthead with the figure beside the kicker. We recorded this
          entry while Codex was still running (it worked 7 min 25 s); it
          then finished, added the outcome line below and committed it as
          9d6d9d2 "P04 type". Lesson: wait for Codex's own summary before
          reviewing. Checked: vectors pass, probe 12/12,
          no horizontal scroll at 375 px. Codex completed verification and
          saved both opening frames in docs/screenshots/P04_375.png and
          docs/screenshots/P04_1440.png. Checks 11 and 12 passed again.
Changed:  next time, say "fill the outcome in prompts/PROMPTS.md" as the
          last numbered step, not inside "Done when". Found for P06: the
          larger chapter rail now sits on the band's right end at ~1000 px
          ("Today" is crossed by the rail meter).
Time:     ~10 min

## 2026-12-19  P05 motion

Prompt:   "Read prompts/P05_motion.md and carry it out exactly. When you
          finish, fill the outcome of the P05 entry in prompts/PROMPTS.md
          and tick P05 in context/PLAN.md." (draft unedited, plus the
          record-keeping sentence learned in P04)
Door:     IDE (Codex in VS Code)
Asked for: what moves, how far, how fast; what never moves; no count-up on
          the claim; reduced motion keeps the argument
Result:   PASS on probe check 10 and all other checks. All vectors pass.
          Fixed spans and exact anchor, no zoom. A simulated DOM test
          covered both scroll directions and reduced motion at startup
          and on preference change. Codex did not open a browser;
          Claude Code (app) then checked the page at localhost:5401: all six
          beats print the right chapter and figure (4 540 Ma, 100 m,
          4 540 Ma, 538.8 Ma, 0.30 Ma, 0.0066 %), text route opens and
          closes, no console errors. Note: the preview pane delivers no
          scroll events on its own (the old rAF loop hid this); with the
          loop gone, the page relies on the browser's scroll event, which
          real browsers send. Screenshot: docs/ekran_goruntuleri/09.
Changed:  src/app.js, styles/stage.css, context/LEDGER.md, context/PLAN.md,
          prompts/PROMPTS.md
Time:     About two minutes

## 2026-12-19  P06 craft

Prompt:   "Read prompts/P06_craft.md and carry it out exactly. Also fix the
          chapter rail crossing the band's Today label at about 1000 px
          (context/PLAN.md, risk 8). When you finish, fill the outcome of
          the P06 entry in prompts/PROMPTS.md and tick P06 in
          context/PLAN.md."
Door:     IDE (Codex in VS Code)
Asked for: composition and rhythm at 320 px and 1440 px, six captures each,
          one moment of restraint, the rail/band overlap fixed
Result:   All twelve probe checks passed. The cold open shows one hairline
          and a sentence. Chrome showed no horizontal overflow across all
          six beats at 320 × 568. At 1000 × 750 the meter cleared the band
          by 65 px horizontally. At 1440 × 900 the rail has its own column.
          Claude Code (app) re-checked in the browser: 1000 × 700 rail list
          hidden, meter at x 970, right of the band end; 1440 × 900 list in
          its own column (x 1216-1406, canvas ends at 1185); 320 × 640 no
          horizontal scroll. Note for P07/P09: gold now marks both the
          opening line (all of Earth's history) and the human hairline;
          the jury may ask which one the accent means.
Changed:  src/app.js, styles/stage.css, docs/screenshots/P06_*.png (twelve
          captures), context/PLAN.md, prompts/PROMPTS.md
Time:     About three minutes

## 2026-12-19  P07 claim check

Prompt:   none for the arithmetic: done by hand by both of us in the
          notebook (prompts/P07_claimcheck.md says the agent must not
          compute). Claude Code (app) only typed it into docs/HANDCHECK.md
          and compared it with the page.
Door:     by hand; recording in the app
Asked for: two methods, two people, one number, compared with the card and
          the page
Result:   Elvin (ratio) and Başak (via the 100 m tape) both got
          0.006607929515 %, rounded 0.0066 %, equal to the card and to the
          printed value. Same notebook page holds the hand-drawn P06
          storyboard (8 cm strips), which replaced the placeholder images.
Changed:  Claude Code checked the arithmetic and the 8 cm drawing sizes
          (0.8 / 5.29 / 0.95 cm), all correct; flagged that Başak's step 1
          reads like "100 × 100" in the notebook (result written is right).
Time:     ~40 min by hand

## 2026-12-19  P08 performance

Prompt:   "Read prompts/P08_performance.md and carry it out exactly. When
          you finish, fill the outcome of the P08 entry in
          prompts/PROMPTS.md and tick P08 in context/PLAN.md."
Door:     IDE (Codex in VS Code)
Asked for: first-load bytes under budget, no long task over 100 ms while
          scrolling; measure before changing anything
Result:   PASS. First load measured 42,587 body bytes and 44,087 transfer
          bytes. The longest main-thread task during a full scroll took
          13.19 ms. All twelve probe checks passed.
Changed:  docs/evidence/P08_performance.txt, context/PLAN.md and this log.
          The baseline met both targets, so app.js and stage.css stayed unchanged.
          Claude Code (app) cross-checked the byte count with `wc -c` on the
          five first-load files: 42,587, the same number.
Time:     ~2 min

## 2026-12-19  P09 accessibility

Prompt:   "Read prompts/P09_accessibility.md and carry it out exactly. Do
          not fill docs/AUDIT.md: Başak writes it after testing the page
          herself. Also decide whether gold should mark only the human
          hairline (today it also draws the opening line), and record the
          choice in context/LEDGER.md. When you finish, fill the outcome of
          the P09 entry in prompts/PROMPTS.md and tick P09 in
          context/PLAN.md."
Door:     IDE (Codex in VS Code); the audit by Başak, by hand
Asked for: keyboard path, focus order, contrast, the text route with the
          claim, source and counter-argument
Result:   All twelve probe checks passed, including 10 and 12. Headless
          Chrome verified skip and toggle entry, visible focus outlines,
          Page Down, Escape and Back restoring focus and scroll position.
          Reduced motion showed the claim, source and distinction between
          Homo sapiens and written history. Manual audit pending with Başak.
Changed:  index.html, src/app.js, styles/stage.css, context/LEDGER.md,
          context/PLAN.md and this log. Gold marks the human hairline
          and its label only. docs/AUDIT.md untouched.
          Claude Code (app) re-checked in the browser: skip link opens the
          text route and focuses its title; the route shows 0.0066 % with
          the card's source; Escape returns focus to the opener; the
          counter is now ink, only the hairline is gold. The palette change
          alters frames 1-6 of the hand storyboard (opening line and big
          numbers no longer gold): marked DEĞİŞTİ in CIZIM_REHBERI.md.
Time:     ~3 min

## 2026-12-22  P10 harden

Prompt:   "Read prompts/P10_harden.md and carry it out exactly. When you
          finish, fill the outcome of the P10 entry in prompts/PROMPTS.md
          and tick P10 in context/PLAN.md."
Door:     IDE (Codex in VS Code)
Asked for: two intentional failures and recovery evidence: shares that do
          not sum to 1.000, a typed number in a caption, then the five-minute
          fresh-session drill
Result:   broke b0 share from 0.14 to 0.15: checks 6 and 9 failed with a
          span mismatch and sum 1.010, then restored it. Broke check 9 with
          typed caption `4 540 Ma`, then restored `Age of the Earth`. Wrote
          both restorations and the drills in docs/RECOVERY.md. A fresh
          IDE session named `earth.present_share = 0.0066 %`, port 5401,
          and P10 harden from ANTI_AMNESIA alone. Final probe and vectors
          both pass.
Changed:  context/ANTI_AMNESIA.md, context/MEMORY.md, context/PLAN.md,
          docs/RECOVERY.md and this log; story.json was restored with no
          net content change.
Time:     ~10 min

## 2026-12-22  P11 package

Prompt:   "Read prompts/P11_package.md and carry it out exactly. When you
          finish, fill the outcome of the P11 entry in prompts/PROMPTS.md
          and tick P11 in context/PLAN.md."
Door:     IDE (VS Code)
Asked for: twelve-check receipt, six live-edit rehearsal, four-minute defence,
          final README and team packaging
Result:   captured the twelve-check receipt in docs/evidence/P11_probe.txt;
          all twelve checks pass and all three card vectors pass. Rehearsed
          six live edits and documented their stage/text-route consequences
          in docs/evidence/P11_defence.md. Updated README.md and the team
          presentation table, marked P11 complete, and prepared the final
          package for the defence.
Changed:  README.md, docs/TEAM.md, docs/evidence/P11_probe.txt,
          docs/evidence/P11_defence.md, context/PLAN.md and this log.
Time:     ~15 min
Review:   2026-12-23, Elvin (reviewer for P09 audit, P10, P11), with Claude
          Code (app): pulled 779a4bd..5ac65b8; no change to story.json,
          src/, index.html or styles/; vectors pass; probe exit 0, 12/12.
          Fixed one stale line: ANTI_AMNESIA still said "P10 harden".

<!-- One entry per phase, written before the run, outcome filled in after. -->
