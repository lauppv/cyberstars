```bash
grep HX- transfers.log | awk '{s += $6} END {print s}'
grep HX- transfers.log | awk '{t[$5] += $6} END {for (a in t) print a, t[a]}'
```
