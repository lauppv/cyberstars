```bash
touch .cache-sync/tools/sizes.sh
```

```bash .cache-sync/tools/sizes.sh
shopt -s nullglob
for f in "$1"/*
do
  echo "$f: $(wc -l < "$f") lines"
done
```
