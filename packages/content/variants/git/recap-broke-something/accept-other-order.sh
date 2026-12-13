printf '*.log\n' > .gitignore
git add .gitignore
git commit -m "Ignore logs"
git restore index.html
git revert --no-edit HEAD~1
