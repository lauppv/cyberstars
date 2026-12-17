git blame index.html
sed -i 's#team\.</footer>#team</footer>#' index.html
git commit -am "No full stop in the footer"
