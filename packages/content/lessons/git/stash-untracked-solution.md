```bash
git stash -u
git status
git restore --source=HEAD~1 README.md
git diff
git commit -am "Fix a typo in the README"
git stash pop
```
