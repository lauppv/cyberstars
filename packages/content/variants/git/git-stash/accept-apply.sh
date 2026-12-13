git stash push
printf '# CyberStars\n\nLearn to code in your browser, for free.\n' > README.md
git commit -am "Fix a typo in the README"
git stash apply
