```bash .cache-sync/tools/peek.sh
log=access.log
echo "== $1"
head -n 1 "$log"
tail -n 1 "$log"
```
