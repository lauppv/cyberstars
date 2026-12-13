cd ~/.cache-sync/proof
echo "HX REPORT, NOVEMBER" > report.txt
echo "moves: $(grep -c HX- ~/halvenor/data/ledger/transfers.log)" >> report.txt
sort ~/halvenor/data/ledger/transfers.log | grep HX-9035 >> report.txt
echo "-- end --" >> report.txt
