git worktree remove ../hotfix
git worktree add ../main-fix main
cd ../main-fix
git pull --ff-only
git cherry-pick ':/Fix the score of margaret'
git push origin main
cd ..
git -C cyberstars worktree remove ../main-fix
