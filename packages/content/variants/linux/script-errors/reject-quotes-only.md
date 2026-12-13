```bash .cache-sync/tools/copy-all.sh
mkdir -p "$2"
n=0
for f in "$1"/*
do
  cp "$f" "$2"
  n=$((n + 1))
done
echo "copied $n files"
```
