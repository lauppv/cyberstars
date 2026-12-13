git worktree add /home/student/hotfix main
cd /home/student/hotfix
sed -i 's/Lern to/Learn to/' README.md
git add README.md
git commit -m "Fix a typo in the README"
cd ~/cyberstars
