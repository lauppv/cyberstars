```bash
touch .cache-sync/tools/sizes.sh
```

```bash .cache-sync/tools/sizes.sh
shopt -s nullglob
for f in "$1"/*.log
do
  echo "$f: $(wc -l < "$f") lines"
done
```

```bash
cd halvenor/app
bash ~/.cache-sync/tools/sizes.sh logs
```
