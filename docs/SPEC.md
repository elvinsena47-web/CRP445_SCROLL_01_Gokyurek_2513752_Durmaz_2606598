# docs/SPEC.md

<!--
THE CARD'S BOUNDARY. Copy your card's numbers into this file and then treat it
as read-only. If you need to change something here, the change goes through
LEDGER.md first.

-->

## Identity

| field | value |
|---|---|
| case | 01 |
| title | The 4.5-Billion-Year Clock |
| family | Deep time |
| port | localhost:5401 |
| question | Where does human history sit on a linear 4.54-billion-year scale? |

## The dataset

IUGS/CGMW 2023 chronostratigraphic chart: 4.54 Ga, 100+ stage boundaries, one human timescale that will not fit.

Derived figures are allowed. A second source is not. If a number needs a source
the card does not name, it does not go on the page.

## The anchor claim

| field | value |
|---|---|
| key | `earth.present_share` |
| value | `0.0066` |
| unit | `%` |
| digits | `4` |
| label | `human history as a share of Earth's history` |
| source | `CGMW 2023 chart; Homo sapiens 0.300 Ma against 4,540 Ma` |

## The six beats

| # | name | share | start | end | the line |
|---|---|---|---|---|---|
| 1 | Cold open | 14 % | 0.00 | 0.14 | One pixel is a million years. |
| 2 | The ruler | 20 % | 0.14 | 0.34 | A metre of tape on the floor, and a nail at 4.54. |
| 3 | The first three billion | 18 % | 0.34 | 0.52 | Nothing to see. That is the point. |
| 4 | The explosion | 16 % | 0.52 | 0.68 | Cambrian, in the last hand's width. |
| 5 | The last six millimetres | 18 % | 0.68 | 0.86 | Everything you have heard of fits on a thumbnail. |
| 6 | Coda | 14 % | 0.86 | 1.00 | The tape is not the scale. The scale is the tape. |

The shares sum to 1.000 and the spans are contiguous. If you edit one number,
edit the two that touch it, and update `reference/case_01.json` only if the card
itself changed.

## The card's three vectors

| progress | expected beat |
|---|---|
| 0.00 | 0 |
| 0.64 | 3 |
| 1.00 | 5 |

## The legal scene

One proportional band, one hairline, one typeface. No map, no photograph.

## The trap

Making the timeline logarithmic and then labelling it linear.

## What is ours

- the scene's execution, within the legal technique
- the type system: scale, measure, weight, one accent colour
- the pacing inside each beat
- the counter-argument, and the closing sentence
- everything at 375 px
