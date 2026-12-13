git stash
git switch main
sed -i 's/Lern/Learn/' README.md
git commit -am "Fix a typo in the README"
git switch search
git stash pop
