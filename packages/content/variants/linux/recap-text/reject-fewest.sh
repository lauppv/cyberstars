awk -F , '{s += $4} END {print s}' fees.csv
cut -d , -f 2 fees.csv | sort | uniq -c | sort -n | head -n 3
