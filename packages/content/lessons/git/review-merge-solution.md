```bash
git switch main
git pull
git merge --no-ff -m "Merge the daily quiz" quiz
git push
git branch -d quiz
git push origin --delete quiz
```
