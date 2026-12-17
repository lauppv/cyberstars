git switch -c profile-page
echo "<p>Your progress, your badges.</p>" >> profile.html
git add profile.html
git commit -m "Add a line"
git push -u origin profile-page
