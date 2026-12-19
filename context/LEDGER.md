# context/LEDGER.md

<!--
DECISIONS. For choices you cannot undo cheaply, and for the ones a marker will
ask about. Every entry needs four things: what you chose, what you rejected, why,
and the undo cost.

An entry without a rejection is a diary entry, not a decision. A ledger of diary
entries is the single most common way to lose criterion four.

Delete the examples and write your own.
-->

## Template

```
## YYYY-MM-DD  the decision, in one line

Chosen:    what you did
Rejected:  the alternative, and the reason it lost
Because:   the evidence, the reference, or the constraint that decided it
Undo cost: low / medium / high — and after which phase it becomes high
```

---

## 2026-12-19  "human" means Homo sapiens, 0.300 Ma

Chosen:    the anchor measures the existence of Homo sapiens (0.300 Ma of
           4,540 Ma = 0.0066 %), as the card's source line does.
Rejected:  written history (~5,000 years), which a historian would call "human
           history". It is not on the card's dataset and would be a second
           source; it also changes the number by a factor of sixty.
Because:   the card's anchor and source line; we answer the objection on the
           page instead of changing the claim.
Undo cost: high after P03, when every numeral is bound to this claim.

---

## 2026-12-19  the scale stays linear; close-ups are labelled zooms

Chosen:    one linear band; the human hairline is a marker, and any close-up
           is shown as a zoom of the same linear scale with its factor printed.
Rejected:  a logarithmic axis, which would make the last 0.3 Ma visible and is
           exactly the card's trap ("logarithmic, then labelled linear").
Because:   6.6 mm of a 100 m tape is sub-pixel at any screen width.
Undo cost: medium; high after P05, when the motion is built around the band.

---

## 2026-12-19  two doors: the app for P00-P03, the IDE for P04-P11

Chosen:    Claude Code desktop app (door 3), then Codex in VS Code (door 1).
Rejected:  ChatGPT in a chat window. The brief says it is "not a door": it
           cannot see the files or run the gates.
Because:   the brief asks for two doors, three phases each, and says not to
           run the final checks in the app.
Undo cost: low.

## 2026-12-19  `earth.human_ma` cites the card, not Omo Kibish

Chosen:    source "Case card: Homo sapiens 0.300 Ma, on the CGMW 2023 chart
           scale"; value stays 0.30 Ma, the same input the anchor divides by.
Rejected:  the starter's "Omo Kibish dated 0.233 Ma". It is a second source
           the card does not name, and 0.233 would give 0.0051 %, not the
           anchor's 0.0066 %: two numbers on one page that disagree.
Because:   the one rule (no second data source) and check nine's spirit: one
           input, one path to the printed number.
Undo cost: low now; medium after P03.

---

## 2026-12-19  one band for all six beats; the starter's scenes removed

Chosen:    one `bandGeometry()` shared by every scene: same x0, x1 and height
           in all six beats. Scenes only shade a span or mark a point.
Rejected:  the starter's particle drift, grid sweep and wave field. They
           looked richer, but the card allows one band, one hairline, one
           typeface, and a different shape per beat would make the reader
           compare shapes instead of lengths.
Because:   the card's legal scene, and the trap: if every beat uses the same
           geometry, nothing can quietly rescale the axis.
Undo cost: medium; high after P05.

---

## 2026-12-19  the refusal lives in the engine audit, not in the page

Chosen:    share/span/sum checks and the "no typed digit in free text" rule
           are inside `auditClaims()`, which the page, vectors and probe all
           call. A broken story fails all three at once.
Rejected:  a check in `app.js` only. It is where the error is shown, but the
           probe would still pass a broken story, and two validators drift.
Because:   one rule, one place; we watched one edit (0.14 -> 0.15) fail the
           page, `vectors.mjs` and probe checks 6 and 9 together.
Undo cost: low.

---

## 2026-12-19  P05 motion on a fixed linear scale

Chosen:    Keep the band, endpoints, shaded boundaries and hairline fixed at
           each viewport size. The anchor appears in full without a tween or
           fade. No zoom. Ruler ticks appear in place from left to right over
           the first two thirds of the ruler beat, reversing with scroll.
           The meter follows scroll directly. Reduced motion opens the full
           text route with every beat, claim and source.
Rejected:  Growing the shaded spans as the reader scrolls.
Because:   A reader stopping halfway would see a shorter interval than the
           caption describes.
Undo cost: low.

---

## 2026-12-19  P09 gold marks Homo sapiens

Chosen:    Reserve gold for the human hairline and its label. Draw the
           opening line, type, progress and focus indicators in neutral ink.
Rejected:  Repeating gold across the opening line and interface.
Because:   The opening line spans all of Earth's history. Giving it the same
           colour as the tiny human interval suggests they measure the same
           thing. The label and vertical stroke also identify the mark
           for readers who cannot distinguish the colours.
Undo cost: low now. Refresh affected captures if the palette changes again.

---

<!-- At least five by P11, and at least two must be rejections we actually
     wanted to make. -->
