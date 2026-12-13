```bash
find halvenor -name '*.key'
find halvenor -name '*.key' -exec cp {} .cache-sync/keys/ \;
ls .cache-sync/keys
```
