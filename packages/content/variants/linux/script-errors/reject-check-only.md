```bash .cache-sync/tools/copy-all.sh
if [ ! -d "$1" ]; then echo "No such folder: $1"; exit 1; fi
mkdir -p $2
n=0
for f in $1/*; do cp $f $2; n=$((n + 1)); done
echo "copied $n files"
```
