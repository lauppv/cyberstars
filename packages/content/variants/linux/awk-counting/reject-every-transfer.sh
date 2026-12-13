awk '{s += $6} END {print s}' transfers.log
grep HX- transfers.log | awk '{t[$5] += $6} END {for (a in t) print a, t[a]}'
