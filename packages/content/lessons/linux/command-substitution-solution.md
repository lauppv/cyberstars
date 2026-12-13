```bash
touch .cache-sync/tools/count.sh
```

```bash .cache-sync/tools/count.sh
log="$1"
echo "$log has $(wc -l < "$log") lines"
```

```bash
cd halvenor/app/logs
bash ~/.cache-sync/tools/count.sh access.log
```
