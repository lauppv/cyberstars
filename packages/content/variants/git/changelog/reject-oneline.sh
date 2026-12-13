git log --oneline v2.0..HEAD > CHANGELOG.md
git add .
git commit -m "Add the changelog"
git shortlog -sn v2.0..HEAD
