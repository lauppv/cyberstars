```bash
mkdir -p .cache-sync/notes .cache-sync/proof
touch .cache-sync/notes/todo.txt
cd halvenor/backups/old/.notes
cp lantern-part1.txt ~/.cache-sync/proof/cache-0001.tmp
cp lantern-part2.txt ~/.cache-sync/proof/cache-0002.tmp
cp quiet-accounts.txt ~/.cache-sync/proof/cache-0003.tmp
ln -s /home/student/halvenor/app/config/payments.conf ~/.cache-sync/pay.conf
ls -lR ~/.cache-sync
```
