git stash
git reflog
git cherry-pick f178615 c0653b0
sed -i 's/Yuor/Your/' profile.html
git commit -a --fixup=HEAD~1
git rebase -i --autosquash HEAD~3
git stash pop
