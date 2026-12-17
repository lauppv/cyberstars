```bash
echo 'subject=$(head -n 1 "$1"); if [ "${#subject}" -gt 50 ]; then echo "Subject over 50 characters"; exit 1; fi' >> hooks/commit-msg
cat hooks/commit-msg
git add hooks/commit-msg
git commit -m "Refuse long subjects"
git add leaderboard.txt
git commit -m "Add margaret to the leaderboard so she can see her score today"
git commit -m "Add margaret to the leaderboard"
```
