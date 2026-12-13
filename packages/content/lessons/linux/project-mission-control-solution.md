```bash
pgrep -af export
kill $(pgrep export-cards)
kill -9 $(pgrep export-clients)
pgrep -af export
ls data/exports/tmp
rm data/exports/tmp/*.part
grep ERROR app/logs/export.log | sed 's/.* ERROR //' | sort -u > ~/.cache-sync/notes/night-shift.txt
cat ~/.cache-sync/notes/night-shift.txt
```
