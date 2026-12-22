# docs/RECOVERY.md

<!--
WHAT WE BROKE, AND WHAT WE LEARNED. Evidence, not narrative. Four lines minimum;
the checker counts non-empty lines, and a heading is not evidence.

Write this in P10 when you break the page on purpose, and again after any real
failure you fixed.
-->

## Failure 1 — beat shares do not sum to 1.000

**How we broke it:** in `story.json`, changed beat b0 `share` from `0.14` to
`0.15` while leaving b0 `start: 0.0` and `end: 0.14`.

**What we saw:** `node tools/probe.mjs . --checks 6,9` returned 2 failed checks:
`beat 0 share 0.15 does not match its span` and `beat shares sum to 1.01, not
1.000`.

**What fixed it:** restored b0 `share` to `0.14` in `story.json`.

**What we changed so it cannot happen again:** no code changed because
`auditClaims()` already rejects both the span/share mismatch and the 1.000 sum;
the drill proves the existing rejection guard.

---

## Failure 2 — typed number in a caption

**How we broke it:** replaced beat b0 `attrib` in `story.json` with the typed
caption `4 540 Ma` instead of the claim template.

**What we saw:** `node tools/probe.mjs . --checks 9` failed check 9 with
`beat 0 attrib has a typed number; use a {claim.key} template`.

**What fixed it:** restored b0 `attrib` to `Age of the Earth` in `story.json`.

**What we changed so it cannot happen again:** no code changed because
`auditClaims()` already scans free caption text for digits and requires
`{claim.key}` templates.

---

## The five-minute drill

Do this at the end of P10, with one person out of the room:

1. Open a fresh session in the folder.
2. Ask it: "what is the claim, what port, and which phase?"
3. It must name all three from `context/ANTI_AMNESIA.md` alone.
4. Run `node tools/probe.mjs .` and `node tools/vectors.mjs`.
5. Write the result here.

| date | who ran it | claim named | port named | phase named | probe |
|---|---|---|---|---|---|
| 2026-12-22 | fresh IDE session | Yes — `earth.present_share = 0.0066 %` | Yes — `localhost:5401` | Yes — P10 harden | PASS |
