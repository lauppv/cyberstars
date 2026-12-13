printf '.env\n*.log\nlogs/\n' > .gitignore
git add .
git commit -m "Ignore logs and secrets"
