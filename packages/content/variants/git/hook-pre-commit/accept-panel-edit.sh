git config core.hooksPath hooks
git add .
git commit -m "Add the quiz"
sed -i '$d' quiz/quiz.js
git add .
git commit -m "Add the quiz"
