```bash
touch .cache-sync/tools/check-files.sh
```

```bash .cache-sync/tools/check-files.sh
for f in "$@"
do
  if [ ! -e "$f" ]; then echo "MISSING $f"
  elif [ ! -s "$f" ]; then echo "EMPTY $f"
  else echo "OK $f"; fi
done
```
