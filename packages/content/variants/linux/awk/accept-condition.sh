awk '$5 ~ /^HX-/ {print $5, $3}' transfers.log > ~/.cache-sync/proof/hx-pairs.txt
