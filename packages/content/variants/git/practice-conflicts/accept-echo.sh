git log main -1 -- file1
git log camille-edits -1 -- file2
git merge camille-edits
echo "one, by Diego" > file1
echo "two, by Camille" > file2
git add file1 file2
git commit -m "Merge camille-edits"
