```bash .cache-sync/tools/look.sh
#!/usr/bin/env bash
ls
tail -n 3 access.log
```

```bash
chmod u+x .cache-sync/tools/look.sh
cd halvenor/app/logs
../../../.cache-sync/tools/look.sh
```
