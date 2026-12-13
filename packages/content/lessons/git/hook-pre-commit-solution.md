```bash
git config core.hooksPath hooks
git add quiz
git commit -m "Add the daily quiz"
sed -i '/console.log/d' quiz/quiz.js
git add quiz
git commit -m "Add the daily quiz"
```
