git log --format='- %s' > CHANGELOG.md
git add .
git commit -m "Add the changelog"
git shortlog -sn HEAD
