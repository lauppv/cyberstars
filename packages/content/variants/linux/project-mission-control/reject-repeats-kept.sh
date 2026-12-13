kill -9 $(pgrep -f /opt/halvenor/export-)
rm data/exports/tmp/*.part
grep ERROR app/logs/export.log | sed "s/.* ERROR //" | sort > ~/.cache-sync/notes/night-shift.txt
