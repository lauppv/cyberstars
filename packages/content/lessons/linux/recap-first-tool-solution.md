```bash
touch .cache-sync/tools/collect.sh
```

```bash .cache-sync/tools/collect.sh
#!/bin/bash
if [ ! -d "$1" ]
then
  echo "No such folder: $1"
  exit 1
fi
dest=~/.cache-sync/proof/configs
mkdir -p "$dest"
shopt -s nullglob
for f in "$1"/*.conf
do
  cp "$f" "$dest"
  echo "took $(basename "$f")"
done
```

```bash
bash .cache-sync/tools/collect.sh halvenor/app/config
ls .cache-sync/proof/configs
```
