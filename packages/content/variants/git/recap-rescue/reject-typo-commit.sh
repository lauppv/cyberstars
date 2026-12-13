git stash
git branch weekend c0653b0
git switch weekend
git rebase main
sed -i 's/Yuor/Your/' profile.html
git commit -am "Fix the profile title"
git switch main
git merge weekend
git branch -d weekend
git stash pop
