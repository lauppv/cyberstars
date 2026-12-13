git switch -c dark-mode
git add dark.css
git commit -m "Add dark mode"
git switch main
git merge dark-mode
git merge toggle
sed -i '/^<<<<<<<\|^=======\|^>>>>>>>/d; /browser.<\/p>/d' index.html
git add index.html
git commit -m "Add the dark mode toggle"
git branch -d dark-mode toggle
git tag -a v1.1 -m "Dark mode"
