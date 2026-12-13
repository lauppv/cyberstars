git worktree add -b release-2.1 /home/student/hotfix origin/release-2.1
cd /home/student/hotfix
sed -i 's/ 95$/ 905/' leaderboard.txt
git add leaderboard.txt
git commit -m "Fix the score of margaret"
