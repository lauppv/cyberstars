```bash
git log --format="%h %ad %an %s" --all -- file1
git log --format="%h %ad %an %s" --all -- file2
git merge camille-edits
git checkout --ours file1
git checkout --theirs file2
git add file1 file2
git commit --no-edit
```
