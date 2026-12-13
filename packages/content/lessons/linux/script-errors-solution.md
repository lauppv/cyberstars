```bash
mkdir -p "/tmp/t/case files"
touch "/tmp/t/case files/my notes.txt"
bash -x ~/.cache-sync/tools/copy-all.sh "/tmp/t/case files" /tmp/t/out
```

```bash .cache-sync/tools/copy-all.sh
#!/bin/bash
# copies every file of the folder $1 into the folder $2
if [ ! -d "$1" ]
then
  echo "No such folder: $1"
  exit 1
fi
mkdir -p "$2"
n=0
for f in "$1"/*
do
  cp "$f" "$2"
  n=$((n + 1))
done
echo "copied $n files"
```
