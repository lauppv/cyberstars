```bash
touch .cache-sync/tools/report.sh
```

```bash .cache-sync/tools/report.sh
if [ ! -f "$1" ]; then echo "No such file: $1"; exit 1; fi
echo "Report for $2"
echo "moves: $(grep -c -- "-> $2 " "$1")"
echo "total: $(awk -v a="$2" '$4 == a {s += $5} END {print s}' "$1")"
```
