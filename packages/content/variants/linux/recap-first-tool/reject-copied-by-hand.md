```bash
touch .cache-sync/tools/collect.sh
```

```bash .cache-sync/tools/collect.sh
echo "took app.conf"
echo "took db.conf"
echo "took mail.conf"
echo "took payments.conf"
```

```bash
mkdir -p .cache-sync/proof/configs
cp halvenor/app/config/*.conf .cache-sync/proof/configs
```
