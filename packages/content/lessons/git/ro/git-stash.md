```message
Maya: Urgent! README-ul de pe pagina principală scrie "Lern to code". Poți să-l repari chiar acum, într-un commit separat? "Fix a typo in the README".
You: Sunt în mijlocul meniului nou din index.html...
Maya: Pune-l deoparte, repară greșeala, apoi te întorci la el. Nu face commit la un meniu pe jumătate gata.
```

Ești în mijlocul unui lucru și ai nevoie pentru câteva minute de un folder curat: un
fix urgent, un pull, o privire pe alt branch. Munca ta nu e gata de commit. **git
stash** o pune deoparte:

```bash
git stash
```

```text
Saved working directory and index state WIP on main: 5314f7f Add a footer
```

Schimbările tale din fișierele urmărite pleacă din folder și ajung într-un loc sigur,
**stash**-ul. Folderul e din nou curat, ca în ultimul commit. Faci ce ai de făcut,
apoi îți aduci munca înapoi:

```bash
git stash pop
```

`pop` pune schimbările înapoi în folder și le scoate din stash.

```places
{
  "steps": [
    {
      "caption": "Meniul tău pe jumătate gata e în folder. Fix-ul din README are nevoie de un început curat.",
      "folder": [
        "index.html"
      ],
      "staged": [],
      "history": [
        "Update the README"
      ]
    },
    {
      "caption": "git stash pune meniul deoparte. Folderul e curat.",
      "command": "git stash",
      "folder": [],
      "staged": [],
      "history": [
        "Update the README"
      ]
    },
    {
      "caption": "Repari greșeala și faci commit doar cu ea.",
      "command": "git commit -m \"Fix a typo in the README\"",
      "folder": [],
      "staged": [],
      "history": [
        "Fix a typo in the README",
        "Update the README"
      ]
    },
    {
      "caption": "git stash pop aduce meniul înapoi, peste commit-ul nou.",
      "command": "git stash pop",
      "folder": [
        "index.html"
      ],
      "staged": [],
      "history": [
        "Fix a typo in the README",
        "Update the README"
      ]
    }
  ]
}
```

Un fișier nou, pe care Git încă nu-l urmărește, nu intră în stash. Adaugă `-u` ca să
le iei și pe astea: `git stash -u`.

---

## Misiune: Ține minte unde erai

Pune deoparte munca la meniu, schimbă `Lern` în `Learn` în `README.md` și fă commit
doar cu fix-ul ăsta, cu mesajul `Fix a typo in the README`. Apoi adu-ți înapoi munca la
meniu.

**Rezultat așteptat**

Cel mai nou commit repară README-ul și nimic altceva, iar meniul tău e înapoi în
`index.html`, fără commit.
