git fetch -p
git rebase origin/main
git tag -a v2.0 -m "Release 2.0"
git push
git push --tags
git branch -d stats-draft
git push origin :stats-draft
