```bash
git worktree add ../hotfix main
cd ../hotfix
sed -i 's/Lern/Learn/' README.md
git commit -am "Fix a typo in the README"
git worktree list
```
