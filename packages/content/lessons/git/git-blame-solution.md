```bash
git blame index.html
sed -i 's/team.<\/footer>/team<\/footer>/' index.html
git diff
git commit -am "Take the full stop out of the footer"
```
