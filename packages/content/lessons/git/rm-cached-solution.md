```bash
git grep password
git rm --cached config.local
printf 'config.local\n' > .gitignore
git add .gitignore
git commit -m "Stop tracking config.local"
```
