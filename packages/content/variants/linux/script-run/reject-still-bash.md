```bash .cache-sync/tools/look.sh
#!/bin/bash
ls
tail -n 3 access.log
```

```bash
chmod +x .cache-sync/tools/look.sh
cd halvenor/app/logs
bash ~/.cache-sync/tools/look.sh
```
