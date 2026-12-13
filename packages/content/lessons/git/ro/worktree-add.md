```message
Maya: README-ul de pe site-ul live zice iar "Lern to code". Repară-l pe main, acum, te rog!
You: Sunt în mijlocul paginii de căutare, pe branch-ul meu...
Maya: De data asta nu-i da stash. Deschide main într-un al doilea folder, un worktree, și lasă-ți branch-ul cum e.
```

Un repository are un singur folder de lucru și un singur branch deschis în el. Ca să
lucrezi pe două branch-uri deodată, dă-i repository-ului un al doilea folder, un
**worktree**, cu alt branch în el:

```bash
git worktree add ../hotfix main
```

`../hotfix` e un folder nou lângă `cyberstars`, cu `main` deschis în el. Împarte
același repository: un commit făcut într-un folder apare imediat în istoricul
celuilalt. Treci de la unul la altul cu `cd`, și nu trebuie să dai stash sau commit
la nimic făcut pe jumătate.

```bash
git worktree list
```

```text
/home/student/cyberstars  6459836 [search]
/home/student/hotfix      6de386e [main]
```

Un branch poate fi deschis într-un singur worktree, așa că Git refuză să deschidă
`main` într-un al doilea folder cât timp e deja deschis în altul.

---

## Misiune: Repari main fără să-ți lași branch-ul

Deschide `main` într-un worktree nou, în `~/hotfix`. Acolo, repară `Lern` în `Learn` în
`README.md` și fă commit pe `main`. Munca ta la căutare din `~/cyberstars` trebuie să
rămână cum e.

**Rezultat așteptat**

`~/hotfix` e un worktree pe `main`, iar cel mai nou commit al lui repară README-ul;
`~/cyberstars` e tot pe `search`, cu schimbarea ta din `index.html` fără commit.
