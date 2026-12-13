git config core.hooksPath hooks
git config --global alias.unstage "restore --staged"
git restore --staged secrets.txt
git worktree add ../review leaderboard-v2
