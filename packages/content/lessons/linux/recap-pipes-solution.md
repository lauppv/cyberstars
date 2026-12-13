```bash
echo "HX REPORT, NOVEMBER" > ~/.cache-sync/proof/report.txt
echo "moves: $(grep HX- transfers.log | wc -l)" >> ~/.cache-sync/proof/report.txt
grep HX-9035 transfers.log | sort >> ~/.cache-sync/proof/report.txt
echo "-- end --" >> ~/.cache-sync/proof/report.txt
cat ~/.cache-sync/proof/report.txt
```
