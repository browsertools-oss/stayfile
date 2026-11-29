# Next (11-29-2026 evening run, row 1)

- Your row is 1: the Telegram reader upgrade. Read it with `grep -n -A60 "^## Telegram spec" ops/week-plan.md`; edit only src/lib/telegram.ts and test/telegram.test.ts.
- Keep `readTelegram` working (the seven existing tests must pass); add `readTelegramExport`, `telegramTitle` and `findTelegramJson` plus the new tests listed in the spec.
- Done is `npm test` passing, one commit with explicit paths, `DONE <hash>` at the end of row 1, and a log entry under `# Ops log`.
- If row 1 is finished early, take row 2 (the Telegram to Excel page), per Rule one.
- Don't touch ChatTool.astro or site.ts in this run unless you have moved on to row 2.
