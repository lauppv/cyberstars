```message
Maya: Urgent! README-ul de pe pagina principală scrie "Lern to code". Poți să-l repari chiar acum, într-un commit separat? "Fix a typo in the README".
You: Sunt în mijlocul meniului nou din index.html...
Maya: Pune-l deoparte, repară greșeala, apoi te întorci la el. Nu face commit la un meniu pe jumătate gata.
```

Imaginează-ți că gătești și sună cineva la ușă. Nu arunci mâncarea și nici n-o servești
pe jumătate gătită. Dai tigaia deoparte, deschizi ușa, apoi te întorci la gătit.

**git stash** face același lucru cu munca ta. Uneori ești în mijlocul a ceva care nu e
gata de commit și ai nevoie de un folder curat pentru câteva minute, de exemplu pentru o
reparație urgentă. `git stash` îți pune schimbările deoparte:

```bash
git stash
```

```text
Saved working directory and index state WIP on main: 5314f7f Add a footer
```

Hai să citim răspunsul lui Git:

- „working directory” e numele lung dat de Git folderului tău de lucru, iar „index” e
  un nume mai vechi al zonei de staging. Deci Git a salvat ce era în amândouă;
- `WIP` vine de la „work in progress”, adică muncă în desfășurare, încă neterminată;
- `on main: 5314f7f Add a footer` spune unde erai: pe `main`, deasupra commit-ului
  `5314f7f`.

Schimbările tale pleacă din folder și ajung într-un loc sigur, **stash**-ul. Folderul e
din nou curat, exact ca în ultimul commit. Uită-te la panou: la Modificate scrie „Nimic”,
iar numărul de la Stash-uri a urcat de la 0 la 1.

Acum fă ce ai de făcut. Când ai terminat, adu-ți munca înapoi:

```bash
git stash pop
```

`pop` pune schimbările înapoi în folder și le scoate din stash. Stash-uri revine la 0.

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

Încă ceva: `git stash` ia doar schimbările din fișierele pe care Git le urmărește deja.
Un fișier nou, pe care Git nu l-a salvat niciodată, rămâne în folder. Adaugă `-u` ca să-l
pui și pe el deoparte: `git stash -u`. Îl exersezi puțin mai târziu.

---

## Misiune: Ține minte unde erai

Pune deoparte munca la meniu, schimbă `Lern` în `Learn` în `README.md` și fă commit
doar cu fix-ul ăsta, cu mesajul `Fix a typo in the README`. Apoi adu-ți înapoi munca la
meniu.

**Rezultat așteptat**

Cel mai nou commit repară README-ul și nimic altceva, iar meniul tău e înapoi în
`index.html`, fără commit.
