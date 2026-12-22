# P11 package defence

## Live-edit rehearsal

The page is driven by `story.json`; `src/engine.js` validates and resolves it,
and `src/app.js` renders the resolved result in both routes. Each rehearsal
change is restored after observation.

1. **Claim value:** edit `claims.earth.present_share.value`.
   - Stage consequence: the coda counter and counter unit change through
     `formatClaim()`, and the coda claim source remains paired with that value.
   - Text consequence: the anchor value and claim line change in the text route.
   - Guard: no digit is typed in markup or styles.

2. **Claim source:** edit `claims.earth.present_share.source`.
   - Stage consequence: the stage does not invent a source; it continues to
     display the bound claim value.
   - Text consequence: `anchor-source` changes in the text route.
   - Guard: one claim, one source line, no second dataset.

3. **Beat line:** edit a beat's `line`.
   - Stage consequence: the pinned caption's lede changes at that beat.
   - Text consequence: the corresponding ordered text-beat line changes.
   - Guard: the beat remains in the same engine interval.

4. **Scene:** edit a beat's `scene.kind`.
   - Stage consequence: the canvas painter for that beat changes its single
     legal visual treatment.
   - Text consequence: the argument remains available as text; scene differences
     do not create or replace a claim.
   - Guard: no map, photograph, remote asset or second chart.

5. **Beat share:** edit a beat's `share` while leaving the touching spans alone.
   - Stage consequence: `auditClaims()` rejects the story and the page cannot
     present a coherent beat; P10 proved this with b0.
   - Text consequence: the text route is not allowed to look like a valid story.
   - Guard: restore `share`, `start` and `end` together and keep the sum 1.000.

6. **Caption number:** replace a claim-bound caption with typed digits.
   - Stage consequence: check nine rejects the story before a caption is shown
     as a valid claim.
   - Text consequence: the text route does not receive an unbound numeric
     caption.
   - Guard: use a `{claim.key}` template, such as
     `{tape.human_mm}` or `{earth.present_share}`.

## Four-minute defence

- **0:00-1:30 — Argument:** Earth is 4,540 Ma; Homo sapiens is 0.300 Ma; the
  anchor is 0.300 / 4,540, rounded to 0.0066 %. The linear 100 m teaching tape
  turns that into 6.6 mm.
- **1:30-2:30 — Mechanism:** `resolve()` chooses the beat and exposes local
  progress; the stage only renders its result. The text route uses the same
  `story.json`, claims and source.
- **2:30-3:20 — Live edit:** Başak changes one claim value or one line and
  identifies the stage and text-route consequence. The edit is restored.
- **3:20-4:00 — Rejection and guard:** no logarithmic axis, no second dataset,
  no typed numerals, and no scene that overrides the engine. Probe checks 6 and
  9 demonstrate those boundaries.

## Final receipt

Date: 2026-12-22
Probe: `node tools/probe.mjs .` exit code 0; all twelve checks pass.
Vectors: `node tools/vectors.mjs`; all three card vectors pass.
Receipt: `docs/evidence/P11_probe.txt`.
