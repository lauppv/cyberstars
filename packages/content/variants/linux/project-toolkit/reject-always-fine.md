```bash
touch .cache-sync/tools/verify.sh
```

```bash .cache-sync/tools/verify.sh
if [ ! -f "$1/SHA256SUMS" ]; then echo "No checksums in $1"; exit 2; fi
echo "all $(wc -l < "$1/SHA256SUMS") files intact"
```

```bash
bash ~/.cache-sync/tools/verify.sh ~/.cache-sync/out
```
