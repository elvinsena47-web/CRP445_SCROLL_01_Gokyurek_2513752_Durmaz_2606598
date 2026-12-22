# context/MEMORY.md

<!--
EXPERIENCE. What happened, dated, and what this machine does. Not decisions:
those go in LEDGER.md. Not plans: those go in PLAN.md.

An entry is useful if it saves a future session five minutes. "The server
starts" is not an entry. "The server needs PORT set before node, because this
shell exports nothing" is one.

Delete the examples and write your own.
-->

## The machine

| item | value |
|---|---|
| OS | Windows 11 Education 10.0.26300 |
| Node | v26.13.1 |
| Git | 2.56.1.windows.1 |
| browser used for the captures | not chosen yet (P06) |
| editor | VS Code (from P04) |
| agent tool(s) | Claude Code desktop app (door 3, app); Codex in VS Code (door 1, IDE) |

## 2026-12-19  the starter's reference card was out of date

`02_STARTER/reference/case_01.json` said the anchor was `0.0017 %` and called
beat five "The last three centimetres". The contract in `06_CASE_CONTRACTS/`
says `0.0066 %` and "The last six millimetres". We copied the contract over the
starter's file. Lesson: the contract folder is the card; the starter is only an
example.

## 2026-12-19  folder names need plain Latin letters

Check one rejects "Gökyürek". The folder uses `Gokyurek`; the real spelling is
kept in `docs/TEAM.md`.

## 2026-12-22  P10 recovery drills

The share rejection is active in `auditClaims()`: changing b0 from `0.14` to
`0.15` failed checks 6 and 9 with a span mismatch and a sum of `1.010`. The
typed-caption rejection is also active: replacing b0 `attrib` with `4 540 Ma`
failed check 9. Restoring both values returns the twelve-check probe to PASS.
