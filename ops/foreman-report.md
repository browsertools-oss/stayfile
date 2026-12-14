# Foreman report 12-14-2026

**Yesterday's runs:** All six recent daily runs succeeded (latest 12-13 evening, 3m13s; 12-13 morning took 33m42s). Shipped: P2 Pro key activation (acb027c), Store links for FF-HEIC (0bd3251) and FF-IS (eb5d0dc), Store watch log, plus the boss's answer and CEO notes. No failures. ops/discarded.txt does not exist.

**Checked DONE rows:** Rows 1 and 2 verified: the commits 4ee38b5, cdef147 and acb027c exist and test/extension-license.test.ts is present. I did not run a build.

**Plan changes:** qa issue 76 (the FF-HEIC link commit left "It is not in the other store yet; that link will appear here when it is." on /heic-to-jpg-extension/, line 7) goes first in today's morning row with exact text; it stays open until the fix lands. Added a guardrail retiring that sentence from the Store links spec, since the spec itself produced it. Row 2's own work is already DONE, so the morning run falls through to row 3 (G1 Firefox HEIC guide) under rule one.

**Needs the boss:** Nothing. Note for the next plan: the Firefox HEIC guide (G1) can now link to the live FF-HEIC listing.
