git show --stat HEAD
cat config.local
git rm -q --cached config.local
echo config.local >> .gitignore
git add .gitignore
git commit -m "Keep config.local local"
