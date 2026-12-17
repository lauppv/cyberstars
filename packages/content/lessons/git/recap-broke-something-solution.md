```bash
git status
git restore file1
git log -p -2 -- file3
git revert --no-edit HEAD
printf '*.log\n' > .gitignore
git rm --cached server.log
git add .gitignore
git commit -m "Ignore log files"
git clean -n -d
git clean -f -d
git status
```
