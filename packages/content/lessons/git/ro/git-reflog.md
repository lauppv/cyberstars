```message
You: Ajutor! Mi-am șters branch-ul profile-page cu -D. Două commit-uri de muncă, duse.
Lukas: Respiră. Git aproape niciodată nu pierde un commit. Uită-te în reflog.
```

Un branch șters, un `reset --hard` prea departe, un rebase ieșit prost: commit-urile par
pierdute, pentru că niciun branch nu le mai arată. Dar Git le păstrează o vreme și ține
minte fiecare loc în care a fost HEAD. Înregistrarea asta e **reflog**-ul, de la
„reference log”: un jurnal cu locurile prin care ai trecut.

```bash
git reflog
```

```text
5314f7f HEAD@{0}: checkout: moving from search to main
e94c8c9 HEAD@{1}: commit: Add search results
fe00fbf HEAD@{2}: commit: Add a search box
5314f7f HEAD@{3}: checkout: moving from main to search
```

Fiecare rând e o mutare a lui HEAD, cea mai nouă prima: un commit, o trecere pe alt
branch, un reset. Id-ul de la început e locul în care era HEAD după mutarea aceea, iar
`HEAD@{1}` înseamnă „acum o mutare”. Citește-l pe ăsta de jos în sus: ai trecut pe
`search`, ai făcut două commit-uri și te-ai întors pe `main`.

Ca să salvezi munca pierdută, găsește în listă ultimul ei commit și dă-i din nou un nume,
făcând un branch pe el:

```bash
git branch search e94c8c9
```

Branch-ul s-a întors, cu fiecare commit de sub el.

Reflog-ul stă doar pe calculatorul tău, iar Git șterge rândurile vechi după câteva luni.
Pentru greșelile de zi cu zi, e mereu acolo.

---

## Misiune: Înapoi din morți

Adu înapoi branch-ul tău `profile-page`, cu ambele lui commit-uri.

**Rezultat așteptat**

`git log --oneline profile-page` arată `Style the profile page` și
`Add the profile page` deasupra lui `Add a footer`.
