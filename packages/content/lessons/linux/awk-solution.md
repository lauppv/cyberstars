```bash
head -n 2 transfers.log
grep HX- transfers.log | awk '{print $5, $3}' > ~/.cache-sync/proof/hx-pairs.txt
```
