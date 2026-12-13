sed -i 's/Daliy/Daily/' quiz/index.html
sed -i '/console.log/d' quiz/quiz.js
git commit -a --fixup=HEAD~2
git rebase -i --autosquash main
