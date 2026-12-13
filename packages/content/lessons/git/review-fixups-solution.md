```bash
git log --oneline -4
sed -i 's/Daliy/Daily/' quiz/index.html
git commit -a --fixup=":/Add the quiz page"
sed -i '/console.log/d' quiz/quiz.js
git commit -a --fixup=":/Add the quiz script"
git rebase -i --autosquash main
git log --oneline -4
```
