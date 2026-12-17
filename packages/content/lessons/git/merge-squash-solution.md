```bash
git log --oneline main..new-files
git merge --squash new-files
git commit -m "Add file4 and file5"
git log --oneline -3
```
