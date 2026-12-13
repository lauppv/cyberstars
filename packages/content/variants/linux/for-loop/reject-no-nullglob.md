```bash
touch .cache-sync/tools/sizes.sh
```

```bash .cache-sync/tools/sizes.sh
for f in "$1"/*.log
do
  echo "$f: $(wc -l < "$f") lines"
done
```
