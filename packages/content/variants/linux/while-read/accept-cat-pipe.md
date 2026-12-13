```bash
touch .cache-sync/tools/watch.sh
```

```bash .cache-sync/tools/watch.sh
cat "$1" | while read -r a; do
  n=$(grep -c -- "$a" "$2")
  echo "$a: $n"
done
```
