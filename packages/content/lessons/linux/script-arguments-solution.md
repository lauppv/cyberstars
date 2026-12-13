```bash .cache-sync/tools/peek.sh
log="$1"
echo "== $log"
head -n 1 "$log"
tail -n 1 "$log"
```

```bash
cd halvenor/app/logs
bash ~/.cache-sync/tools/peek.sh payments.log
```
