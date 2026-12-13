awk '/HX-/ {s += $6} END {print s}' transfers.log
awk '$5 ~ /HX/ {t[$5] += $6} END {for (a in t) print a, t[a]}' transfers.log | sort
