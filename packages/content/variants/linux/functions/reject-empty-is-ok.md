```bash
touch .cache-sync/tools/check-files.sh
```

```bash .cache-sync/tools/check-files.sh
check_file() {
  if [ -e "$1" ]; then echo "OK $1"; else echo "MISSING $1"; fi
}
for f in "$@"; do check_file "$f"; done
```
