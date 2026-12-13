cd ~/hotfix
printf '2.1.1\n' > VERSION
git add VERSION
git commit -m "Set the version to 2.1.1"
git tag -a v2.1.1 -m "Release 2.1.1"
git push --follow-tags origin release-2.1
