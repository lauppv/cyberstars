```message
You: Ajutor! Mi-am șters branch-ul profile-page cu -D. Două commit-uri de muncă, duse.
Lukas: Respiră. Git aproape niciodată nu pierde un commit. Uită-te în reflog.
```

Un branch șters, un `reset --hard` prea departe, un rebase care a mers prost:
commit-urile par duse, pentru că niciun branch nu le mai arată. Dar Git le păstrează o
vreme și ține minte peste tot pe unde a fost HEAD. Însemnările astea sunt **reflog**-ul:

```bash
git reflog
```

```text
5314f7f HEAD@{0}: checkout: moving from search to main
e94c8c9 HEAD@{1}: commit: Add search results
fe00fbf HEAD@{2}: commit: Add a search box
5314f7f HEAD@{3}: checkout: moving from main to search
```

Fiecare rând e o mutare a lui HEAD, cea mai nouă întâi: un commit, un switch, un reset.
Id-ul de la început e locul unde era HEAD după ea. Găsește ultimul commit al muncii
pierdute și dă-i din nou un nume:

```bash
git branch search e94c8c9
```

Branch-ul e înapoi, cu toate commit-urile de sub el.

Reflog-ul e doar pe calculatorul tău, iar Git șterge intrările vechi după câteva luni.
Pentru greșelile de zi cu zi, e mereu acolo.

---

## Misiune: Înapoi din morți

Adu înapoi branch-ul tău `profile-page`, cu ambele lui commit-uri.

**Rezultat așteptat**

`git log --oneline profile-page` arată `Style the profile page` și
`Add the profile page` deasupra lui `Add a footer`.
