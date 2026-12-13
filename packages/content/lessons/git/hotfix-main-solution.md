```bash
cd ../hotfix
git switch main
git pull
git cherry-pick release-2.1~1
git push
cd ~/cyberstars
git worktree remove ../hotfix
```
