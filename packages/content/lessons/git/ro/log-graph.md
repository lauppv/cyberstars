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
*   247b010 Merge branch 'scores-table'
|\
| * e6ea7ad Add kim to the scores
* | 2266b82 Add a search box
|/
| * 533c931 Try a red heading
|/
* 017afad Add a lesson about loops
* d118989 Say hello on the home page
* bea0828 Add the scores
* 018aa37 Add the colours
* b07ca94 Start the practice site
```

Hai să-l citim de jos în sus, cum a crescut istoricul. Fiecare `*` e un commit. După
`Add a lesson about loops`, linia se desparte în trei. `Try a red heading` e pe un
branch al lui și nu se unește cu nimic. Celelalte două părți au primit
`Add a search box` și `Add kim to the scores`, iar sus se unesc din nou în commit-ul de
merge. Fără `--all`, titlul roșu al Camillei n-ar apărea deloc. E
același fel de desen ca în lecțiile astea, făcut din litere. De acum îl folosești pe el în
locul lor, cum fac programatorii în fiecare zi.

Adaugă `--decorate` ca să vezi numele branch-urilor lângă commit-urile lor.

---

## Misiune: Imaginea de ansamblu

Arată istoricul tuturor branch-urilor deodată, desenat ca un graf, câte un rând pentru
fiecare commit.

**Rezultat așteptat**

Vezi cele două commit-uri cu stilul întunecat ale Camillei pe o linie separată, lângă
`main`.
