git restore index.html
git revert --no-edit HEAD
git clean -fd
printf '*.log\n' > .gitignore
git rm -q --cached server.log
git add .gitignore
git commit -m "Ignore log files"
