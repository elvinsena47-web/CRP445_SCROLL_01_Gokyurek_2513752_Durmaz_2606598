# docs/HANDCHECK.md

The independent calculation. Two people, two methods, one number. Worked by
hand in our notebook on 19.12.2026 (photo: `docs/evidence/P07_handcheck_defter.webp`;
legible copy: `docs/storyboard/P06_P07_dijital_kopya.webp`). Typed here by
Claude Code from the notebook; the arithmetic is ours.

## The claim under test

`earth.present_share` = `0.0066` `%`

Printed on the page as: **0.0066 %** (Coda, top right; and in the text route's
claims table)

## Person A: Elvin Sena Gökyürek, direct calculation

| step | expression | value | unit |
|---|---|---|---|
| 1 | age of Homo sapiens | 0.300 | Ma |
| 2 | age of the Earth | 4,540 | Ma |
| 3 | 0.300 ÷ 4,540 = 0.00006607929515; × 100 | 0.006607929515 | % |
| 4 | rounded to 4 decimal places | 0.0066 | % |

Method: calculator. Date: 19.12.2026.

## Person B: Başak Durmaz, tape calculation (a different route)

| step | what you did differently | value | unit |
|---|---|---|---|
| 1 | tape length in mm: 100 m × 1,000 | 100,000 | mm |
| 2 | years per mm: 4,540,000,000 ÷ 100,000 | 45,400 | years/mm |
| 3 | Homo sapiens on the tape: 300,000 ÷ 45,400 | 6.607929515 | mm |
| 4 | share of the tape: 6.607929515 ÷ 100,000 × 100 | 0.006607929515 | % |
| 5 | rounded to 4 decimal places | 0.0066 | % |

Method: calculator, via the tape instead of the ratio. Date: 19.12.2026.

Note: in the notebook, step 1 reads like "100 × 100"; the result written
(100,000 mm) is the one for 100 × 1,000, which is correct.

## The comparison

| | value | differs from the card by |
|---|---|---|
| the card | 0.0066 | — |
| person A | 0.0066 (0.006607929515 unrounded) | 0 |
| person B | 0.0066 (0.006607929515 unrounded) | 0 |

A and B agree with each other and with the card. Definition note: the card
calls this "human history", but the input is the first appearance of Homo
sapiens (0.300 Ma), not written history. On our definition the number is
correct; on a historian's (about 5,000 years of writing) it would be about
sixty times smaller. That is why the page says "Homo sapiens, not written
history" in the coda.

## What the page must show

- the value: `0.0066`
- the unit: `%`
- the source line: `CGMW 2023 chart; Homo sapiens 0.300 Ma against 4,540 Ma`

Checked on 19.12.2026 at `localhost:5401`: the coda prints `0.0066 %`, and
the text route prints the same value, unit and source line.

## The consequence, in one sentence

On a 100-metre tape of Earth's history, Homo sapiens occupies about 6.6 mm,
0.0066 % of the total length: everything we call human fits in the last
thumbnail of a linear scale.
