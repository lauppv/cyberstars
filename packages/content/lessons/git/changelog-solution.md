```bash
git log --format='- %s' v2.0..HEAD > CHANGELOG.md
cat CHANGELOG.md
git add CHANGELOG.md
git commit -m "Add the changelog"
git shortlog -sn v2.0..HEAD
```
