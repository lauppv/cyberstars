```bash
git rebase main
grep -n "<h1>\|<<<\|>>>" index.html
git checkout --theirs index.html
sed -i 's/CyberStars Academy/CYBERSTARS ACADEMY/' index.html
git add index.html
git rebase --continue
```
