```bash
printf '*.log\n.env\n' > .gitignore
git status
git add .gitignore
git commit -m "Ignore logs and secrets"
```
