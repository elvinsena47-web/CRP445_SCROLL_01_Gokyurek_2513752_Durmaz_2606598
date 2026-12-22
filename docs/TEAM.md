# docs/TEAM.md

<!--
WHO DID WHAT. Two names, two roles, and the rotation. The marker reads this to
check that both members worked on both halves, and that the demo is not one
person's performance.
-->

## Members

| | name | student ID | GitHub handle |
|---|---|---|---|
| A | GÖKYÜREK, Elvin Sena | 2513752 | elvinsena47-web |
| B | DURMAZ, Başak | 2606598 | basakdrmz04-ai |

## Roles

| phase | driver (writes) | reviewer (reads the diff) |
|---|---|---|
| P00 setup | Elvin (app door) | Başak |
| P01 spine | Elvin (app door) | Başak |
| P02 stage | Elvin (app door) | Başak |
| P03 data | Elvin (app door) | Başak |
| P04 type | Elvin (IDE door, Codex) | Başak |
| P05 motion | Elvin (IDE door, Codex) | Başak |
| P06 craft | Elvin (IDE door, Codex) | Başak |
| P07 claim check | Elvin and Başak, by hand, two methods | each other |
| P08 performance | Elvin (IDE door, Codex) | Başak |
| P09 accessibility | Elvin (IDE door, Codex); audit by Başak, by hand | Başak (code); Elvin (audit) |
| P10 harden | Başak (IDE door) | Elvin |
| P11 package | Başak (IDE door) | Elvin |

The rotation is not a formality: the person who did **not** write a phase runs
its gate. If both names are on every phase and neither reviewed, say so honestly
--- the reviewer column being empty is a finding the marker will ask about.

## Doors used

| door | phases | which agent tool |
|---|---|---|
| IDE | P04-P06, P08-P11 | Codex in VS Code |
| CLI | | |
| app | P00-P03 | Claude Code desktop app |

At least two doors, each for at least three phases. Write the phases, not the
word "yes".

## The demo

| part | who speaks |
|---|---|
| the argument, in ninety seconds | Başak |
| the live edit | Başak |
| the questions | Elvin |

## What each of us can explain without notes

| topic | A | B |
|---|---|---|
| why the claim is load-bearing | Elvin: it is the only measured fraction tying Homo sapiens to Earth's age. | Başak: without the anchor, the six beats become decoration instead of one argument. |
| how `resolve()` decides the beat | Elvin: `beatAt()` chooses the last start reached by progress; `beatProgress()` measures position inside it. | Başak: the engine returns the beat name and local/global position; the renderer does not decide it. |
| where the reduced-motion route comes from | Elvin: `prefers-reduced-motion` in the stylesheet keeps the text route available. | Başak: `#story-text` is the scroll-free route populated from the same `story.json`. |
| what check nine actually reads | Elvin: every printed claim, source, unit and typed-free-text rule. | Başak: check nine fails typed digits in captions and missing or incomplete claim data. |
| the one decision we rejected | Elvin: a logarithmic axis was rejected because it would hide the card's linear-scale trap. | Başak: a second human-timescale source was rejected because the card already gives 0.300 Ma. |
