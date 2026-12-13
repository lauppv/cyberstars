```bash
git switch -c release-2.1 main
echo 2.1.0 > VERSION
git commit -am "Set the version to 2.1.0"
git push -u origin release-2.1
```
