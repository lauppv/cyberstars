kill -9 $(pgrep -f /opt/halvenor/export-)
rm data/exports/tmp/*
grep ERROR app/logs/export.log | sed "s/.* ERROR //" | sort -u > ~/.cache-sync/notes/night-shift.txt
