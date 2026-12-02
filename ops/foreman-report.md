# Foreman report 12-02-2026

**Runs (last 24h):** 12-01 morning run failed after 59 min with nothing committed (shared credit ran out; the CEO notes say 7 of 8 free models now fail). The 12-01 evening run finished (64 min) on the one model that answers. Earlier runs were green.

**Shipped (from git):** one worker commit, 28e17f7 (qa 41: picker opens the first chat, aria-live, guide sentence). Checked in the code: `openPicked` and the guide sentence are there; the build and 478 tests passed per the log. Closed already. Row 1 steps (a) thin-page test and (b) the four merges are NOT done, and row 2 (top ten pages 1 to 5) is NOT done. The plan is one day behind.

**Plan changes:**
- Marked row 1 step (0) DONE 28e17f7.
- Put the fixes for open `qa` issue 44 at the top of today's morning row (link the two Telegram pages in the guide sentence; make the aria-live region always present around the hidden picker). Issue 44 stays open until the commit exists.
- Told today's morning run to finish the leftover row 1 (a) and (b) and row 2 before row 3's own items, in line with the "finish earlier steps" rule.
- Added guardrails: aria-live must not start hidden; link any page named in copy; weak-model rule (small step, build and test, commit, no reading runs).

**Needs the boss:** The 12-06 target (thin pages 44 down to 10) now depends on six copy batches, and the crew is on weak free models, doing about one commit a run. Likely out of reach unless the owner tops up credit (CEO filed the ask) or the batches shrink to three or four pages. Also ops/growth-brief.md is still dated 11-27 and the ask-boss script has exited 1 repeatedly.
