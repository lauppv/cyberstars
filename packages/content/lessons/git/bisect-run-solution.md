```bash
echo 'grep -q font-family style.css' > ~/check.sh
git bisect start HEAD v1.0
git bisect run bash ~/check.sh
git bisect reset
```
