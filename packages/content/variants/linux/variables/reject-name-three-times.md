```bash
touch .cache-sync/tools/peek.sh
```

```bash .cache-sync/tools/peek.sh
echo "== access.log"
head -n 1 access.log
tail -n 1 access.log
```
