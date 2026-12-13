sed -i 's/Daliy/Daily/' quiz/index.html
git add quiz/index.html
git commit --fixup=quiz~2
git rebase -i --autosquash main
