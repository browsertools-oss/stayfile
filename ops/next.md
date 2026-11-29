# Next (11-30-2026)

- Rows 3, 7 and 11 are the growth slots. Check `grep -n "^# Growth brief" ops/growth-brief.md`: if it is dated 11-30-2026, row 3 takes its first item, row 7 the second and row 11 the third. If it is still dated 11-27, skip row 3 and do not ask the boss until the backlog is done (the 11-29 answer).
- Backlog item 1, the guide `telegram-export-chat-history-missing`, is unblocked now that rows 5 and 8 are done. Its links to /telegram-chat-to-pdf/ and the export guide resolve.
- Fix the PdfTool action button: it is enabled before any file is read, so an early click throws "Cannot read properties of undefined (reading 'file')". Either disable it until the file list is ready or guard `run()` on an empty list. Found while writing the merge browser case.
- Add a browser case for a zipped Telegram export with one photo, since only result.json alone is tested, and run `node scripts/browser-check.mjs` now that node scripts execute in this environment.
