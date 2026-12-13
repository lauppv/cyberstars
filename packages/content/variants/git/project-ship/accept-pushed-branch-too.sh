git push -u origin streak
git switch main
git merge streak
git push
git tag -a v2.1 -m "Streak"
git push --tags
git branch -d streak
git push origin --delete streak
