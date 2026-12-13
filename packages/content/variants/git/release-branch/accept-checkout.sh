git checkout -b release-2.1
printf "2.1.0\n" > VERSION
git add VERSION
git commit -m "Set the version to 2.1.0"
git push --set-upstream origin release-2.1
