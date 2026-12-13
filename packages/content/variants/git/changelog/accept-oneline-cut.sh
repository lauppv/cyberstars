git log --format=%s v2.0..main | sed 's/^/- /' > CHANGELOG.md
git add .
git commit -m "Add the changelog"
git shortlog -s -n v2.0..
