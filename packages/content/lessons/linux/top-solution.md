```bash
top -b -n 1 -o %MEM | head -n 12
ps aux --sort=-%mem | head -n 2
```
