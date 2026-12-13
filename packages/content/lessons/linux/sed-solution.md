```bash
head -n 3 victims.csv
sed 's/[^,]*@/***@/' victims.csv > ~/.cache-sync/proof/victims-safe.csv
head -n 3 ~/.cache-sync/proof/victims-safe.csv
```
