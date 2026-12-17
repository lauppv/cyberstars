git log --oneline --author=lukas@example.com
sed -i 's/deploy@cyberstars.example/team@cyberstars.dev/' file6
git add file6
git commit -m "Fix the address in file6"
