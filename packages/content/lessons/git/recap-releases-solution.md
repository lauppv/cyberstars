```bash
git switch release-2.1
sed -i 's/Lern/Learn/' README.md
git commit -am "Fix a typo in the README"
echo 2.1.1 > VERSION
git commit -am "Set the version to 2.1.1"
git tag -a v2.1.1 -m "Release 2.1.1"
git push
git push origin v2.1.1
git switch main
git merge --no-edit release-2.1
git push
git archive --format=tar.gz --prefix=cyberstars-2.1.1/ -o ~/cyberstars-2.1.1.tar.gz v2.1.1
```
