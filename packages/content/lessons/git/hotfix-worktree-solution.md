```bash
git worktree add ../hotfix release-2.1
cd ../hotfix
sed -i 's/margaret 95$/margaret 905/' leaderboard.txt
git commit -am "Fix the score of margaret"
cd ~/cyberstars
```
