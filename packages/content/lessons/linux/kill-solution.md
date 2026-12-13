```bash
pgrep -af export
kill $(pgrep export-clients)
pgrep -af export
kill -9 $(pgrep export-clients)
pgrep -af export
```
