mkdir -p .cache-sync/notes .cache-sync/proof
touch .cache-sync/notes/todo.txt
cp halvenor/backups/old/.notes/lantern-part1.txt .cache-sync/proof/cache-0001.tmp
cp halvenor/backups/old/.notes/lantern-part2.txt .cache-sync/proof/cache-0002.tmp
mv halvenor/backups/old/.notes/quiet-accounts.txt .cache-sync/proof/cache-0003.tmp
ln -s /home/student/halvenor/app/config/payments.conf .cache-sync/pay.conf
