```bash
touch .cache-sync/tools/check-files.sh
```

```bash .cache-sync/tools/check-files.sh
check_file() {
  if [ ! -e "$1" ]
  then
    echo "MISSING $1"
  elif [ ! -s "$1" ]
  then
    echo "EMPTY $1"
  else
    echo "OK $1"
  fi
}

for f in "$@"
do
  check_file "$f"
done
```
