```bash
touch .cache-sync/tools/watch.sh
```

```bash .cache-sync/tools/watch.sh
for a in HX-9035 HX-4471 HX-2208
do
  echo "$a: $(grep -c "$a" "$2")"
done
```
