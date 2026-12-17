```bash
git log --oneline -4
cat quiz/index.html quiz/quiz.js
echo "<h1>Daily Quiz</h1>" > quiz/index.html
git commit -a --fixup=":/Add the quiz page"
echo 'alert("What does print() do?");' > quiz/quiz.js
git commit -a --fixup=":/Add the quiz script"
git rebase -i --autosquash main
git log --oneline -4
```
