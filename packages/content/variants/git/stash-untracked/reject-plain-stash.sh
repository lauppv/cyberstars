git stash
sed -i 's/Lern to code/Learn to code/' README.md
git commit -am "Fix a typo in the README"
git stash pop
