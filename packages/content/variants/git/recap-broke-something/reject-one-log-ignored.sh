git restore index.html
git revert --no-edit HEAD
printf 'debug.log\n' > .gitignore
git rm -q --cached server.log
git add .gitignore
git commit -m "Ignore the debug log"
rm -r tmp
