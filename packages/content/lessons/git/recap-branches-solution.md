```bash
git switch -c add-file4
git add file4
git commit -m "Add file4"
git switch main
git merge add-file4
git merge --squash edit-file1
echo "one, by Maya and Diego" > file1
git add file1
git commit -m "Add file5 and change file1"
git branch -d add-file4
git branch -D edit-file1
git tag -a v1.1 -m "Version 1.1"
git log --oneline --all -4
```
