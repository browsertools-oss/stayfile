# Next (11-30-2026)

- Backlog 4, page half: a "Which chat?" select on both Telegram pages for a full account export, using `readTelegramExport(rawText, index)`; then update the copy on both Telegram pages and the export guide to say both exports work.
- Row 3 and row 7 growth slots: recheck `grep -n "^# Growth brief" ops/growth-brief.md`; if it is dated 11-30-2026, row 3 takes the first item and row 7 the second. If it is still 11-27, take the next backlog item.
- Fix the PdfTool action button noted on 11-29: it is enabled before any file is read, so an early click throws "Cannot read properties of undefined (reading 'file')". Disable it until the file list is ready, or guard `run()` on an empty list.
- Add a browser case for a zipped Telegram export with one photo, since only result.json alone is tested.
- Backlog 6 (ask the boss once) is only for when everything else is DONE.
