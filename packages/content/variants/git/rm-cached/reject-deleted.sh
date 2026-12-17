git rm -q config.local
printf 'config.local\n' > .gitignore
git add .gitignore
git commit -m "Remove config.local"
