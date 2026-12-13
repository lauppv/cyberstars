```bash
touch .cache-sync/tools/check.sh
```

```bash .cache-sync/tools/check.sh
if [ ! -d "$1" ]
then
  echo "No such folder: $1"
else
  ls "$1"
fi
```
