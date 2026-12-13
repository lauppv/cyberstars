date +%F > ~/.cache-sync/notes/health.txt
pgrep -al halvenor >> ~/.cache-sync/notes/health.txt
df -h ~ | tail -n 1 >> ~/.cache-sync/notes/health.txt
