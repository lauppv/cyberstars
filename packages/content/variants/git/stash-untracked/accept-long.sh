git stash push --include-untracked -m 'search page'
sed -i 's/Lern/Learn/' README.md
git commit -am "Fix a typo in the README"
git stash pop
