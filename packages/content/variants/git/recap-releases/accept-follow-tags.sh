git switch release-2.1
sed -i 's/Lern to/Learn to/' README.md
git add README.md
git commit -m "Fix a typo in the README"
printf '2.1.1\n' > VERSION
git add VERSION
git commit -m "Set the version to 2.1.1"
git tag -a v2.1.1 -m "Release 2.1.1"
git push --follow-tags
git switch main
git pull --no-rebase --no-edit . release-2.1
git push origin main
git archive -o ~/cyberstars-2.1.1.tar.gz --prefix=cyberstars-2.1.1/ v2.1.1
