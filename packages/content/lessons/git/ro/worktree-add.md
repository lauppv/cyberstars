```message
Maya: README-ul de pe site-ul live zice iar "Lern to code". Repară-l pe main, acum, te rog!
You: Sunt în mijlocul paginii de căutare, pe branch-ul meu...
Maya: De data asta nu-i da stash. Deschide main într-un al doilea folder, un worktree, și lasă-ți branch-ul cum e.
```

De obicei, un repository are un singur folder de lucru, cu un singur branch în el. Ca să
lucrezi pe două branch-uri deodată, poți da repository-ului un al doilea folder, un
**worktree**, cu alt branch în el. E ca și cum ai avea un al doilea birou, ca să nu fie
nevoie să-l strângi pe primul.

```bash
git worktree add ../hotfix main
```

`../hotfix` e un folder nou lângă `cyberstars` (`..` înseamnă „folderul de deasupra”), cu
`main` în el. Ambele foldere împart un singur repository: un commit făcut într-unul e
imediat în istoricul celuilalt. Te muți între ele cu `cd`, și nu trebuie să pui nimic
deoparte sau să faci commit la muncă pe jumătate.

```bash
git worktree list
```

```text
/home/student/cyberstars  6459836 [search]
/home/student/hotfix      6de386e [main]
```

Fiecare rând e un folder, commit-ul pe care e și branch-ul lui, între paranteze
pătrate.

Un branch poate fi deschis într-un singur worktree odată. Așa că Git refuză să deschidă
`main` într-un al doilea folder cât timp alt folder îl are deja.

---

## Misiune: Repari main fără să-ți lași branch-ul

Deschide `main` într-un worktree nou, în `~/hotfix`. Acolo, repară `Lern` în `Learn` în
`README.md` și fă commit pe `main`. Munca ta la căutare din `~/cyberstars` trebuie să
rămână cum e.

**Rezultat așteptat**

`~/hotfix` e un worktree pe `main`, iar cel mai nou commit al lui repară README-ul;
`~/cyberstars` e tot pe `search`, cu schimbarea ta din `index.html` fără commit.
