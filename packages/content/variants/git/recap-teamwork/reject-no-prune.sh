git pull --rebase
git push
git tag -a v2.0 -m "Release 2.0"
git push origin v2.0
git push origin --delete stats-draft
git branch -D stats-draft
