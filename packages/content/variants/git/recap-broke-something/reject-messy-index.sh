git revert --no-edit HEAD
printf '*.log\n' > .gitignore
git rm -q --cached server.log
git add .gitignore
git commit -m "Ignore log files"
git clean -fd
