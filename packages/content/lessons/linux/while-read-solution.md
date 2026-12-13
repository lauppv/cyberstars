```bash
touch .cache-sync/tools/watch.sh
```

```bash .cache-sync/tools/watch.sh
while read -r account
do
  echo "$account: $(grep -c "$account" "$2")"
done < "$1"
```
