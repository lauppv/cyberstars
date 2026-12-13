```bash
touch .cache-sync/tools/peek.sh
```

```bash .cache-sync/tools/peek.sh
log=access.log
echo "== $log"
head -n 1 "$log"
tail -n 1 "$log"
```

```bash
cd halvenor/app/logs
bash ~/.cache-sync/tools/peek.sh
```
