```bash
touch .cache-sync/tools/verify.sh
```

```bash .cache-sync/tools/verify.sh
#!/bin/bash
if [ ! -f "$1/SHA256SUMS" ]
then
  echo "No checksums in $1"
  exit 2
fi
changed=$(cd "$1" && sha256sum -c SHA256SUMS 2>/dev/null | grep -v ': OK$' | cut -d : -f 1)
if [ -z "$changed" ]
then
  echo "all $(wc -l < "$1/SHA256SUMS") files intact"
  exit 0
fi
echo "$changed" | while read -r f
do
  echo "changed: $f"
done
exit 1
```

```bash
bash ~/.cache-sync/tools/verify.sh ~/.cache-sync/out
```
