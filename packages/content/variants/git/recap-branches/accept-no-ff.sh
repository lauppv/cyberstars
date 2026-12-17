git switch -c add-file4
git add file4
git commit -m "Add file4"
git switch main
git merge --no-ff --no-edit add-file4
git merge --squash edit-file1
git checkout --theirs file1
echo "one, by Maya and Diego" > file1
git add .
git commit -m "Add file5 and change file1"
git branch -d add-file4
git branch -D edit-file1
git tag -a v1.1 -m "Version 1.1"
