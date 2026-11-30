# Foreman report 11-30-2026

**Runs (last 24h):** Last three runs all green (11-29 morning 11m, 11-29 evening 34m, 11-30 02:47 35m). The 11-27 morning failure is older than the window. Last night's run stopped on time with the plan nearly all DONE.

**Shipped (from git, not the log):** Telegram reader pick index and three tests (7ac9de4), browser tests for FIT to GPX (79b6d60), the "simply" copy fix (9fe1e15), plus the guide and HEIC/EXIF tests earlier in the evening run. Live check: /telegram-chat-to-excel/, /telegram-chat-to-pdf/ and /guides/telegram-json-to-excel/ return 200 on stayfile.app, so the CEO's deploy went out. I did not run tests or a build myself; the log says 471 tests, 156 pages.

**Open qa issue:** #39 (five minor notes from 3d01ca7). None fixed yet. The fifth (unused pick code) is not a bug, the picker is coming this morning.

**Plan changes:** Added row 2b ahead of row 3 for this morning, because row 2 was already DONE and the runs would otherwise start on growth row 3 with a stale brief. 2b holds, in order: the PdfTool early-click fix with a browser test (CEO's first Monday item; I confirmed the code still has no guard in run()), the qa 39 fixes with exact files and text then close #39, the Telegram "Which chat?" page half with copy changes (CEO item 2), and the Telegram zip browser test (CEO item 3). Added one guardrail: plain-words copy, no programmer terms (qa 39 repeated the garbled-sentence kind of note). Row 3 and later stay as they were.

**Needs the boss:** (1) Row 2b is four items for one run; if the morning run is short, the zip test spills to the evening run, which is fine, but please check the order when you replan. (2) The growth brief is still dated 11-27; the brief for 11-30 is due tonight, so rows 3, 7 and 11 are waiting on it and will fall back to the backlog until the boss replans after it lands. Backlog item 6 is the only one left after 2b.
