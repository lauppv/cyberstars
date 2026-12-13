git switch release-2.1
sed -i 's/Lern/Learn/' README.md
git commit -am "Fix a typo in the README"
echo 2.1.1 > VERSION
git commit -am "Set the version to 2.1.1"
git tag -a v2.1.1 -m "Release 2.1.1"
git push --follow-tags
git archive -o ~/cyberstars-2.1.1.tar.gz --prefix=cyberstars-2.1.1/ v2.1.1
