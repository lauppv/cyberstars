```bash
touch .cache-sync/tools/check.sh
```

```bash .cache-sync/tools/check.sh
if [ ! -e "$1" ]
then
  echo "No such folder: $1"
  exit 1
fi
ls "$1"
```
