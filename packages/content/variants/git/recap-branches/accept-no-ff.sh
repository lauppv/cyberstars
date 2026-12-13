git switch -c dark-mode
git add dark.css
git commit -m "Add dark mode"
git switch main
git merge --no-ff --no-edit dark-mode
git branch -d dark-mode
git tag -a v1.1 -m "Dark mode"
