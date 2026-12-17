git bisect start
git bisect bad
git bisect good v1.0
grep '<title>' index.html
git bisect good
grep '<title>' index.html
git bisect bad
grep '<title>' index.html
git bisect good
git bisect reset
git reset --hard 0624d81~1
