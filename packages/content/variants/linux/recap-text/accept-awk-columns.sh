awk -F, '{t += $4} END {print t}' fees.csv
awk -F, '{print $2}' fees.csv | sort | uniq -c | sort -nr | head -3
