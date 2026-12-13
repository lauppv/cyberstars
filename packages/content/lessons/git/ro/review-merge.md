```message
Oliver: Aprobat! Fă-i merge în main, cu un commit de merge numit Merge the daily quiz, ca quiz-ul să apară în istoric ca o singură bucată de muncă.
Oliver: Camille a dat push pe main acum un minut, așa că pornește din cel mai nou. Și după aia fă curat cu branch-ul, peste tot.
```

Ultimul pas al unei runde de review, totul din părțile de dinainte:

- treci pe `main` și adu-l la zi;
- unește cu `--no-ff`, care face un commit de merge chiar și când Git ar putea doar să
  împingă `main` înainte („ff” vine de la fast-forward), și `-m` pentru mesajul lui;
- dă push lui `main`;
- șterge branch-ul, aici și pe server.

De ce un commit de merge aici? Ca quiz-ul să apară în istoric ca o singură bucată de
muncă, cu toate commit-urile lui unite într-un punct. Pe GitHub, butonul verde Merge al
unui pull request face pe server primii pași din lista asta.

---

## Misiune: Faci merge la quiz

Fă merge la `quiz` în cel mai nou `main`, cu un commit de merge `Merge the daily quiz`,
dă push la `main`, apoi șterge `quiz` de pe calculatorul tău și de pe server.

**Rezultat așteptat**

`main` de pe server se termină cu `Merge the daily quiz`, care unește cel mai nou commit
al Camillei cu quiz-ul tău; `quiz` nu mai există nici aici, nici pe server.
