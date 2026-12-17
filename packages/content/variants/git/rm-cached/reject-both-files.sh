git rm -q --cached config.local file5
printf 'config.local\nfile5\n' > .gitignore
git add .gitignore
git commit -m "Stop tracking"
