```bash
cd ../hotfix
echo 2.1.1 > VERSION
git commit -am "Set the version to 2.1.1"
git tag -a v2.1.1 -m "Release 2.1.1"
git push
git push origin v2.1.1
cd ~/cyberstars
```
