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

<!-- At least five by P11, and at least two must be rejections we actually
     wanted to make. -->
