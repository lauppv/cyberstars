```bash
git status
printf '*.log\n.env\n' > .gitignore
git status
git add .gitignore file4
git commit -m "Ignore the server files, add file4"
```
