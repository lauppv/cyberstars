sed -i 's/Daliy/Daily/' quiz/index.html
git add quiz
git commit --fixup=HEAD~2
sed -i '/console.log/d' quiz/quiz.js
git add quiz
git commit --fixup=HEAD~2
git rebase -i --autosquash main
