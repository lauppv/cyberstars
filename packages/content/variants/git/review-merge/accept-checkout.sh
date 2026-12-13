git checkout main
git pull --ff-only
git merge quiz --no-ff -m "Merge the daily quiz"
git push origin main
git push origin :quiz
git branch -d quiz
