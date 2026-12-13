pgrep -af halvenor
{ date +%F; pgrep -af halvenor; df -h ~ | tail -n 1; } > ~/.cache-sync/notes/health.txt
