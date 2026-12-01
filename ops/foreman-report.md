# Foreman report 12-01-2026

**Runs (last 24h):** Six recent daily-agent runs, all green (last two: 11-30 morning 38m, 11-30 evening 40m). No failures, no timeouts.

**Shipped (from git):** Telegram account-export chat picker (66d0aa6), browser tests for the picker on both Telegram pages (72d4077, 3d8b657, 4867e11), the dataNext chip test (362e9ce), copy fixes (c148398, 94c89f7, fbe6616), a button-disabled fix (e8616b7). Nothing from the new 12-01 plan is done yet; it was written last night, so no DONE marks to check. The evening ask-boss calls exited 1 twice (the agent fell back to the plan, fine).

**Plan changes:**
- Row 1 (12-01 morning) now starts with step (0): the three fixes from open `qa` issue 41 (picker never loads the first chat, no aria-live, stale sentence in the Telegram history guide), with exact file, approach and check. Issue 41 stays open until the commit exists.
- Added a guardrail: a preselected picker must load its item.

**Needs the boss:** Nothing blocking. Note ops/growth-brief.md is still dated 11-27, so backlog item 1 will keep skipping until a new brief is written.
