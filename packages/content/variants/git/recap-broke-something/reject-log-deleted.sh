git restore index.html
git revert --no-edit HEAD
printf '*.log\n' > .gitignore
git rm -q server.log
git add .gitignore
git commit -m "Ignore log files"
git clean -fd
