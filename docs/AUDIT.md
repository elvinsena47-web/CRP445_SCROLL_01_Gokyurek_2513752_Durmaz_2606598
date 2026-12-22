# docs/AUDIT.md

<!--
THE PAGE, AUDITED BY SOMEBODY WHO DID NOT BUILD IT. Four lines minimum; a
heading is not evidence.

Run this in P09 or P10, with the other member of the pair as the auditor. The
auditor opens the page and writes what they see, not what they were told.
-->

## Pass one — the text route only

Open the page with the text toggle, read it once, and answer without looking at
the scroll:

| question                                     | answer |
| -------------------------------------------- | ------ |
| what is the claim?                           | Earth's 4.54-billion-year history placed on one linear 100 m tape shows that Homo sapiens has existed for only 0.0066 % of Earth's history (the last 6.6 mm). |
| what is the unit?                            | Ma (million years ago), m (100 m teaching tape), mm (6.6 mm on the tape), and % (percentage share). |
| where does the source line say it came from? | CGMW 2023 chart; Homo sapiens 0.300 Ma against 4,540 Ma (and Cohen, Finney, Gibbard & Fan, The ICS International Chronostratigraphic Chart, Episodes 36 (2013) 199-204; the 100 m tape is a teaching device, not a measurement of the Earth). |
| what does the last beat answer?              | The coda answers where human history sits on the scale, reminding that the tape represents the scale itself and specifically refers to Homo sapiens, not written history. |
| is there a counter-argument, and what is it? | Yes — the text route notes that written history covers only part of the 0.0066 % span (and the coda specifies "Homo sapiens, not written history"). |

If any answer is "I could not tell", the text route is incomplete.

## Pass two — motion on, sound off, keyboard only

Unplug the mouse. Tab through the page and stop when you think you are in the
right place.

| check                                            | result |
| ------------------------------------------------ | ------ |
| the first Tab reaches the skip link              | Yes — pressing Tab brings focus to the skip link at the top left. |
| the skip link reaches the text route             | Yes — pressing Enter opens the text route directly. |
| every interactive control is reachable           | Yes — repeated Tab reaches every button and link on the page. |
| focus is always visible                          | Yes — the focus outline remains visible on active controls. |
| Escape returns from the text route to the scroll | Yes — pressing Esc closes the text route and returns to the scroll view. |
| nothing traps the focus                          | Yes — Tab continues cycling through controls without getting stuck. |

## Pass three — 375 px, one thumb

| check                                   | result |
| --------------------------------------- | ------ |
| no horizontal scroll                    | Yes — content fits within 375 px width without sideways overflow. |
| the chapter title does not clip         | Yes — the title wraps cleanly inside the viewport. |
| the claim is legible without zoom       | Yes — numbers and main claims remain readable at 375 px. |
| the text route is usable one-handed     | Yes — the text route scrolls vertically and is easy to read on a narrow screen. |
| the six captures at 375 px are readable | Yes — checked `docs/screenshots/P06_320_b0…b5.png` captures. |

## Pass four — the numbers

Open `story.json` beside the page. For each printed number:

| printed on the page | claim key | value matches | unit matches | source present |
| ------------------- | --------- | ------------- | ------------ | -------------- |
| 4 540 Ma | `earth.age_ma` | Yes | Yes | Yes |
| 100 m | `tape.metres` | Yes | Yes | Yes |
| 538.8 Ma | `cambrian.start_ma` | Yes | Yes | Yes |
| 0.30 Ma | `earth.human_ma` | Yes | Yes | Yes |
| 0.0066 % | `earth.present_share` | Yes | Yes | Yes |
| 1 540 Ma | `story.after_first_span_ma` | Yes | Yes | Yes |
| 45.4 Ma | `tape.ma_per_m` | Yes | Yes | Yes |
| 6.6 mm | `tape.human_mm` | Yes | Yes | Yes |

Any row with a "no" is a check-nine failure, and it is the finding of the audit.

## The verdict

All eight numerical claims match `story.json` in value, unit, and source citation, and the text route clearly states the main claim, units, and the distinction between Homo sapiens and written history with no check-nine failures found.

**What we are fixing before P11:** three things, in order.
1. Run the intentional break/restore verification drill in P10 and document it in `docs/RECOVERY.md`.
2. Ensure all hand-check and hardening requirements from `prompts/P10_harden.md` pass cleanly.
3. Complete final packaging and verify the `docs/TEAM.md` presentation table with Elvin in P11.
