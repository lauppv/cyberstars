```bash
touch .cache-sync/tools/collect.sh
```

```bash .cache-sync/tools/collect.sh
if [ ! -d "$1" ]; then echo "No such folder: $1"; exit 1; fi
mkdir -p ~/.cache-sync/proof/configs
for f in "$1"/*.conf; do cp "$f" ~/.cache-sync/proof/configs; echo "took ${f##*/}"; done
```
