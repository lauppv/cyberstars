```bash
git log --oneline -4
git log --oneline -- quiz/index.html
cat quiz/index.html
echo "<h1>Daily Quiz</h1>" > quiz/index.html
git log --oneline -4
git commit -a --fixup=HEAD~2
git rebase -i --autosquash main
git log --oneline -4
```
