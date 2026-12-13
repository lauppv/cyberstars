```bash
date +%F > ~/.cache-sync/notes/health.txt
pgrep -af halvenor >> ~/.cache-sync/notes/health.txt
df -h ~ | tail -n 1 >> ~/.cache-sync/notes/health.txt
cat ~/.cache-sync/notes/health.txt
```
