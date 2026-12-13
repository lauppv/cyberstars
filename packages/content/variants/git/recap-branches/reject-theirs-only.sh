git switch -c dark-mode
git add dark.css
git commit -m "Add dark mode"
git switch main
git merge dark-mode
git merge --squash toggle
git checkout --theirs index.html
git add index.html
git commit -m "Add the dark mode toggle"
git branch -d dark-mode
git branch -D toggle
git tag -a v1.1 -m "Dark mode"
