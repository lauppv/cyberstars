```bash
git stash
git reflog -8
git branch weekend c0653b0
git switch weekend
sed -i 's/Yuor/Your/' profile.html
git commit -a --fixup=HEAD~1
git rebase -i --autosquash main
git switch main
git merge weekend
git branch -d weekend
git stash pop
```
