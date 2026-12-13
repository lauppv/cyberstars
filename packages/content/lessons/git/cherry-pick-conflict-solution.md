```bash
git log --oneline main -3
git cherry-pick main~1
sed -i '/^<<<<<<<\|^=======\|^>>>>>>>/d; /team, 2026<\/footer>/d; s/team · v2.0/team, 2026 · v2.0/' index.html
git add index.html
git cherry-pick --continue
```
