git switch main
git merge --no-ff -m "Merge the daily quiz" quiz
git pull --no-rebase --no-edit
git push
git branch -d quiz
git push origin --delete quiz
