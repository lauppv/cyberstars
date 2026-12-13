git stash -u
git switch release-2.1
sed -i 's/margaret 95$/margaret 905/' leaderboard.txt
git commit -am "Fix the score of margaret"
git switch profile
git stash pop
