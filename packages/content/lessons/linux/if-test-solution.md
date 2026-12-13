```bash
touch .cache-sync/tools/check.sh
```

```bash .cache-sync/tools/check.sh
if [ ! -d "$1" ]
then
  echo "No such folder: $1"
  exit 1
fi
ls "$1"
```

```bash
bash ~/.cache-sync/tools/check.sh halvenor/app/logs
bash ~/.cache-sync/tools/check.sh halvenor/vault
echo $?
```
