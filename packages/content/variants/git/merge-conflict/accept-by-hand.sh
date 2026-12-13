git merge new-title
printf '<!DOCTYPE html>\n<html>\n<head>\n  <title>CyberStars</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>CyberStars Academy</h1>\n  <p>Learn to code in your browser.</p>\n  <footer>Made by the CyberStars team</footer>\n</body>\n</html>\n' > index.html
git add index.html
git commit -m "Merge new-title"
