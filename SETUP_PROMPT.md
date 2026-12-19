# P00 setup protocol for Case 01 -- The 4.5-Billion-Year Clock

Copy this file into your student repository as `SETUP_PROMPT.md`, then add one
paragraph of your own before you run it: the decision you intend to defend. The
course package stays in a separate folder. The assistant runs this as a
conversation inside your repository.

## 1. Interview, with the repository held read-only

Ask one question per reply, then wait for the answer. Do not infer a person, a
source, a test or an approval from the files. If an answer is unresolved, record
exactly which claim is blocked.

1. **team** -- who are the two students, and who drives first?
2. **tool** -- which assistant and which environment (IDE, CLI, desktop app)?
3. **claim** -- in your own words, what does `earth.present_share` measure, and why
   does it matter to the question: Where does human history sit on a linear 4.54-billion-year scale?
4. **dataset** -- which part of the named dataset will you actually read, and
   which part will you quote from the card?
5. **scene** -- the card permits this technique: *One proportional band, one hairline, one typeface. No map, no photograph.*. How will you
   execute it, and what will you cut?
6. **boundary** -- name your own test case: input, expected result, and the
   independent way you will check it.
7. **rejection** -- which malformed input should the page refuse, and what
   remains visible when it does?
8. **counter-argument** -- what is the strongest objection to your claim, and who
   would make it?

Summarise the eight answers and the destination paths. **Pause for explicit
approval** before creating any file. If files appear before you have answered all
eight, stop and start again.

## 2. Create the working repository, after approval

Create, and nothing else:

```
AGENTS.md
README.md
.gitignore
index.html
src/engine.js
src/app.js
styles/stage.css
story.json
tools/serve.mjs
tools/vectors.mjs
tools/probe.mjs
context/PLAN.md
context/SKILLS.md
context/MEMORY.md
context/ANTI_AMNESIA.md
context/LEDGER.md
prompts/PROMPTS.md
docs/SPEC.md
docs/TEAM.md
docs/HANDCHECK.md
docs/RECOVERY.md
docs/AUDIT.md
reference/case_01.json
docs/screenshots/
docs/evidence/
```

Copy the scaffold files from the course package's `starter/` folder. Then replace
their data with this case's, exactly as printed below.

## 3. This case's data, verbatim

**Question.** Where does human history sit on a linear 4.54-billion-year scale?

**Dataset.** IUGS/CGMW 2023 chronostratigraphic chart: 4.54 Ga, 100+ stage boundaries, one human timescale that will not fit.

**Anchor claim.** key `earth.present_share`, value `0.0066`,
unit `%`, source `CGMW 2023 chart; Homo sapiens 0.300 Ma against 4,540 Ma`.

**The six beats.** Name, share, start, end, and the line. The spans are
contiguous and the shares sum to 1.000.

| # | name | share | start | end | line |
|---|---|---|---|---|---|
| 1 | Cold open | 14 % | 0.00 | 0.14 | One pixel is a million years. |
| 2 | The ruler | 20 % | 0.14 | 0.34 | A metre of tape on the floor, and a nail at 4.54. |
| 3 | The first three billion | 18 % | 0.34 | 0.52 | Nothing to see. That is the point. |
| 4 | The explosion | 16 % | 0.52 | 0.68 | Cambrian, in the last hand's width. |
| 5 | The last six millimetres | 18 % | 0.68 | 0.86 | Everything you have heard of fits on a thumbnail. |
| 6 | Coda | 14 % | 0.86 | 1.00 | The tape is not the scale. The scale is the tape. |

**The three vectors.** Progress resolves to the beat index, numbered from 0:

- progress 0.00 -> beat 0
- progress 0.64 -> beat 3
- progress 1.00 -> beat 5

**The legal scene.** One proportional band, one hairline, one typeface. No map, no photograph.

**The trap.** Making the timeline logarithmic and then labelling it linear.

## 4. Write the twelve phase drafts

Write one file per phase, `prompts/P01_spine.md` through `prompts/P11_package.md`,
using the phase list in `context/PLAN.md`. Each draft must name its goal, its
writable paths, its gate command and its evidence location. Do **not** write
program code in P00. Do **not** fill in the pair's own boundary case, their
counter-argument, or their hand check: those are the pair's work.

## 5. Verify and stop

Confirm that the expected files exist, and that `node tools/vectors.mjs` ends
with `All vectors pass.` Report the files created, the unresolved facts, and the
exact next prompt. End after P00. The pair reviews the diff and decides when to
start P01.

## Our decision to defend (Gökyürek & Durmaz)

We define "human" as Homo sapiens (0.300 Ma), not written history, and we keep
the scale strictly linear; any close-up is labelled as a zoom, never as a
different scale.

## Interview answers (P00, 2026-12-19)

1. **team** -- Elvin Sena Gökyürek (2513752) and Başak Durmaz (2606598). Elvin
   drives first; Başak reviews the design, the calculations and the test results.
2. **tool** -- Door 3 (app): Claude Code desktop app, P00-P03. Door 1 (IDE):
   Codex in VS Code, P04 onwards and the final checks. Git and GitHub for
   version control. No chat window without the folder.
3. **claim** -- `earth.present_share` measures the share of Earth's history
   during which Homo sapiens has existed: 300,000 / 4,540,000,000 x 100 ≈ 0.0066 %.
   It shows how recent human existence is on a linear geological timeline.
4. **dataset** -- We read the geological divisions and major boundaries of the
   IUGS/CGMW 2023 chronostratigraphic chart. We quote from the card Earth's age
   (4,540 Ma) and the Homo sapiens timescale (0.300 Ma).
5. **scene** -- One linear horizontal band for the whole of Earth's history, one
   thin vertical hairline at the end for Homo sapiens, one typeface. No maps,
   photographs or decoration. The hairline is a marker: 6.6 mm of 100 m is below
   one pixel, so a close-up is shown as a labelled zoom of the same linear
   scale, never as a logarithmic one.
6. **boundary** -- progress 0.34 should return beat index 2, because the third
   beat starts at 0.34 (half-open intervals). Checked independently against the
   start/end values on the card.
7. **rejection** -- If the beat shares do not sum to 1.000, the page refuses to
   draw the stage and shows a visible error naming the broken rule; the title
   and the question stay on screen.
8. **counter-argument** -- A historian would say the existence of Homo sapiens
   is not the same as recorded human history. We state that our number measures
   the existence of modern humans, not written history or civilisation.
