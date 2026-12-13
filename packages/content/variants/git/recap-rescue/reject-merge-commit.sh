git stash
git branch weekend c0653b0
git switch weekend
sed -i 's/Yuor/Your/' profile.html
git commit -a --fixup=HEAD~1
git rebase -i --autosquash HEAD~3
git switch main
git merge --no-edit weekend
git branch -d weekend
git stash pop
