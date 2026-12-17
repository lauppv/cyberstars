git rebase main
git checkout --ours index.html
sed -i 's/<h1>CYBERSTARS<\/h1>/<h1>CYBERSTARS ACADEMY<\/h1>/' index.html
git add index.html
git rebase --continue
