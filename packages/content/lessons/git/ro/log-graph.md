```message
Maya: Se întâmplă multe în repo săptămâna asta. Înainte de standup, poți să-ți faci o imagine cu toate branch-urile deodată?
```

De obicei, `git log` arată istoricul branch-ului pe care ești și nimic altceva. Trei
opțiuni îl transformă într-o hartă a întregului repository:

- `--all` arată commit-urile fiecărui branch, nu doar ale tău;
- `--graph` desenează liniile istoricului lângă commit-uri, cu `|`, `/` și `\`;
- `--oneline` păstrează un commit pe rând, ca desenul să încapă pe ecran.

Iată-le pe repo-ul de exerciții din locul de joacă:

```bash
git log --graph --oneline --all
```

```playground
branches
```

```text
*   d507ccb Merge branch 'edit-note2'
|\
| * 073d492 Change note2 on edit-note2
* | 38ebfd2 Add note4
|/
| * d3ef7fb Try red paint
|/
* 2580377 Change note2
* f988d98 Change note1
* 14c016b Add note3
* a9aeef2 Add note2
* 8a1abf7 Add note1
```

Hai să-l citim de jos în sus, cum a crescut istoricul. Fiecare `*` e un commit. După
`Change note2`, linia se desparte în trei. `Try red paint` e pe un branch al lui și nu
se unește cu nimic. Celelalte două părți au primit `Add note4` și
`Change note2 on edit-note2`, iar sus se unesc din nou în commit-ul de merge. Fără
`--all`, vopseaua roșie a Camillei n-ar apărea deloc. E același fel de desen ca în lecțiile astea, făcut din litere. De acum îl folosești pe el în
locul lor, cum fac programatorii în fiecare zi.

Adaugă `--decorate` ca să vezi numele branch-urilor lângă commit-urile lor.

---

## Misiune: Imaginea de ansamblu

Arată istoricul tuturor branch-urilor deodată, desenat ca un graf, câte un rând pentru
fiecare commit.

**Rezultat așteptat**

Vezi cele două commit-uri ale Camillei pe `file4` pe o linie separată, lângă `main`.
