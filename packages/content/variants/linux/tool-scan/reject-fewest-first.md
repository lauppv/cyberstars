```bash
touch .cache-sync/tools/scan-logins.sh
```

```bash .cache-sync/tools/scan-logins.sh
grep 'Failed login' "$1" | awk '{print $NF}' | sort | uniq -c | sort -n | awk '$1 >= 3 {print $1, $2}'
```
