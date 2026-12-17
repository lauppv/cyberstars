```message
Maya: Urgent! README-ul scrie "Lern to code". Repară-l pe main, într-un commit separat, te rog.
You: Sunt pe menu, la jumătatea meniului nou din index.html...
Maya: Nu face commit la un meniu pe jumătate gata.
```

Imaginează-ți că gătești și sună cineva la ușă. Nu arunci mâncarea și nici n-o servești
pe jumătate gătită. Dai tigaia deoparte, deschizi ușa, apoi te întorci la gătit.

**git stash** face același lucru cu munca ta. Uneori ești în mijlocul a ceva care nu e
gata de commit și ai nevoie de un folder curat pentru câteva minute, de exemplu pentru o
reparație urgentă. `git stash` îți pune schimbările deoparte:

Încearcă în locul de joacă. În repo-ul lui de exerciții, o casetă de căutare pe pagina
principală e gata pe jumătate:

```playground
half-done
```

```bash
git stash
```

```text
Saved working directory and index state WIP on main: 017afad Add a lesson about loops
```

Hai să citim răspunsul lui Git:

- „working directory” e numele lung dat de Git folderului tău de lucru, iar „index” e
  un nume mai vechi al zonei de staging. Deci Git a salvat ce era în amândouă;
- `WIP` vine de la „work in progress”, adică muncă în desfășurare, încă neterminată;
- `on main: 017afad Add a lesson about loops` spune unde erai: pe `main`, deasupra commit-ului
  `017afad`.

Schimbările tale pleacă din folder și ajung într-un loc sigur, **stash**-ul. Folderul e
din nou curat, exact ca în ultimul commit: `git status` spune `nothing to commit,
working tree clean`. Ca să vezi ce ai pus deoparte, rulează `git stash list`:

```text
stash@{0}: WIP on main: 017afad Add a lesson about loops
```

Acum fă ce ai de făcut. Când ai terminat, adu-ți munca înapoi:

```bash
git stash pop
```

`pop` pune schimbările înapoi în folder și le scoate din stash. `git status` arată din
nou `modified:   home.html`, iar `git stash list` nu mai afișează nimic.

```places
{
  "steps": [
    {
      "caption": "O casetă de căutare gata pe jumătate e în folder. O reparație urgentă are nevoie de un început curat.",
      "folder": [
        "home.html"
      ],
      "staged": [],
      "history": [
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "git stash pune caseta de căutare deoparte. Folderul e curat.",
      "command": "git stash",
      "folder": [],
      "staged": [],
      "history": [
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "Faci reparația și îi faci commit separat.",
      "command": "git commit -am \"Fix the scores\"",
      "folder": [],
      "staged": [],
      "history": [
        "Fix the scores",
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "git stash pop aduce caseta de căutare înapoi, peste commit-ul nou.",
      "command": "git stash pop",
      "folder": [
        "home.html"
      ],
      "staged": [],
      "history": [
        "Fix the scores",
        "Add a lesson about loops"
      ]
    }
  ]
}
```

Încă ceva: `git stash` ia doar schimbările din fișierele pe care Git le urmărește deja.
Un fișier nou, pe care Git nu l-a salvat niciodată, rămâne în folder. Adaugă `-u` ca să-l
pui și pe el deoparte: `git stash -u`. Îl exersezi puțin mai târziu.

---

## Misiune: Întâi greșeala

Repară greșeala pe `main`, într-un commit doar al ei. Apoi întoarce-te la meniul
neterminat. `README.md` are un singur rând.

**Rezultat așteptat**

Cel mai nou commit de pe `main` schimbă doar `README.md`. Ești din nou pe `menu`, iar
`index.html` are încă meniul tău, fără commit.
