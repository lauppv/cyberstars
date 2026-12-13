cd ../hotfix
git switch main
git pull
git merge --no-edit release-2.1
git push
cd ~/cyberstars
git worktree remove ../hotfix
