git fetch
git checkout -q --track origin/profile-page
echo "<p>Your progress, your badges.</p>" >> profile.html
git add profile.html
git commit -m "Add a line to the profile"
git push
