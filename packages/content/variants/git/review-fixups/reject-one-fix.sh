echo "<h1>Daily Quiz</h1>" > quiz/index.html
echo 'alert("What does print() do?");' > quiz/quiz.js
git commit -a --fixup=HEAD~2
git rebase -i --autosquash main
