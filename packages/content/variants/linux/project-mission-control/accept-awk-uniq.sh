kill -9 $(pgrep -f /opt/halvenor/export-)
find data/exports/tmp -name "*.part" -delete
grep ERROR app/logs/export.log | cut -d " " -f 4- | sort | uniq > ~/.cache-sync/notes/night-shift.txt
