printf '%s\n' 'if [ $(head -n 1 "$1" | wc -m) -gt 51 ]; then echo "Subject over 50 characters"; exit 1; fi' >> hooks/commit-msg
git add hooks
git commit -m "Refuse long subjects"
git commit -am "Add margaret, who joined the team of testers on Monday"
git commit -am "Add margaret"
