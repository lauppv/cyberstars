```bash
touch .cache-sync/tools/pack.sh
```

```bash .cache-sync/tools/pack.sh
if [ ! -d "$1" ]; then echo "No such folder: $1"; exit 1; fi
name=$(basename "$1")
tar -czf "$name.tar.gz" "$1"
echo "packed $name.tar.gz ($(tar -tzf "$name.tar.gz" | grep -vc '/$') files)"
```

```bash
cd ~/.cache-sync/out
bash ~/.cache-sync/tools/pack.sh ~/.cache-sync/notes
```
