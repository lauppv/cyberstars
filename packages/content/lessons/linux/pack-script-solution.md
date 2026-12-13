```bash
touch .cache-sync/tools/pack.sh
```

```bash .cache-sync/tools/pack.sh
#!/bin/bash
if [ ! -d "$1" ]
then
  echo "No such folder: $1"
  exit 1
fi
name=$(basename "$1")
tar -czf "$name.tar.gz" -C "$(dirname "$1")" "$name"
echo "packed $name.tar.gz ($(tar -tzf "$name.tar.gz" | grep -vc '/$') files)"
```

```bash
cd ~/.cache-sync/out
bash ~/.cache-sync/tools/pack.sh ~/.cache-sync/notes
```
