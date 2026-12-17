printf '*.log\n' > .gitignore
git add .gitignore
git commit -m "Ignore logs"
git rm --cached -q server.log
git commit -m "Stop tracking server.log"
rm -r tmp
git restore file1
git revert --no-edit ':/Make file3'
