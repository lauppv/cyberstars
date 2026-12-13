```bash
git switch profile-page
sed -i 's|  <h1>Your profile</h1>|  <h1>Your profile</h1>\n  <p>Your progress, your badges.</p>|' profile.html
git commit -am "Describe the profile page"
git push
```
