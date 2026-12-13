date +%Y-%m-%d > ~/.cache-sync/notes/health.txt
ps -eo pid=,args= | grep "[h]alvenor" | sed "s/^ *//" >> ~/.cache-sync/notes/health.txt
df -h ~ | sed 1d >> ~/.cache-sync/notes/health.txt
