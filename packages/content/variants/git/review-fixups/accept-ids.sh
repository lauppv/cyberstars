echo "<h1>Daily Quiz</h1>" > quiz/index.html
git add quiz
git commit --fixup=HEAD~2
echo 'alert("What does print() do?");' > quiz/quiz.js
git add quiz
git commit --fixup=HEAD~2
git rebase -i --autosquash main
