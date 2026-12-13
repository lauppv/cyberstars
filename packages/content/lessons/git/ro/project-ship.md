```message
Maya: Am făcut review, arată super. Lansează-l! În main, pe server, și pune release-ului tag-ul v2.1.
Lukas: Și fă curat după tine: să nu rămână niciun branch streak, nici pe calculatorul tău, nici pe server.
```

A lansa (ship) înseamnă a-ți trimite munca la oamenii care o folosesc. Iată ultimii
pași ai oricărei funcții noi:

1. aduci branch-ul în `main`. Pornește din cel mai nou `main`, așa că e un
   fast-forward;
2. dai push lui `main`;
3. pui un tag pe versiune și îi dai push;
4. ștergi branch-ul, aici și pe server.

Știi cum ștergi un branch de pe server, cu un push:

```bash
git push origin --delete search
```

Înainte să dai push, verifică încă o dată că n-a mai venit nimic nou: `git fetch`, apoi
`git status`. Dacă serverul s-a mișcat, știi ce ai de făcut.

Asta e toată bucla pe care o vei rula pentru fiecare funcție, la CyberStars și oriunde
altundeva: pull, branch, commit, recuperezi, lansezi, faci curat. Bine ai venit în
echipă!

---

## Misiune: Lansează-l

1. Adu `streak` în `main`, fără commit de merge, și dă push la `main`.
2. Pune pe el un tag adnotat `v2.1`, cu orice mesaj, și dă push la tag.
3. Șterge `streak`, pe calculatorul tău și pe server, dacă e acolo.

**Rezultat așteptat**

`main` de pe server se termină cu cele două commit-uri ale tale pentru streak, serverul
are tag-ul `v2.1` pe ele și nu a mai rămas nicăieri niciun branch `streak`.
