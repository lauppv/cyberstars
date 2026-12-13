```bash
uniq -c senders.txt | head
sort senders.txt | uniq -c | sort -rn > ~/.cache-sync/proof/senders-tally.txt
cat ~/.cache-sync/proof/senders-tally.txt
```
