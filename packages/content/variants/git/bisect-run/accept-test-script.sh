printf 'if grep -q "font-family" style.css; then exit 0; else exit 1; fi\n' > ~/font.sh
git bisect start
git bisect bad
git bisect good v1.0
git bisect run bash ~/font.sh
git bisect reset
