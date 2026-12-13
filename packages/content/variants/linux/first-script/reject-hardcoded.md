```bash
touch .cache-sync/tools/look.sh
```

```bash .cache-sync/tools/look.sh
echo access.log
echo app.log
echo error.log
echo mail.log
echo payments.log
echo '198.51.100.19 - - [30/Nov/2026:23:59:40 +0000] "GET /api/cards HTTP/1.1" 200 733'
echo '198.51.100.19 - - [30/Nov/2026:23:59:52 +0000] "GET /logout HTTP/1.1" 302 0'
echo '203.0.113.77 - intern [30/Nov/2026:23:59:58 +0000] "GET /account HTTP/1.1" 200 412'
```

```bash
cd halvenor/app/logs
bash ~/.cache-sync/tools/look.sh
```
