git worktree add ../hotfix main
cd ../hotfix
sed -i 's/margaret 95$/margaret 905/' leaderboard.txt
git commit -am "Fix the score of margaret"
