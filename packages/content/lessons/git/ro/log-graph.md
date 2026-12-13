```message
Maya: Se întâmplă multe în repo săptămâna asta. Înainte de standup, poți să-ți faci o imagine cu toate branch-urile deodată?
```

De obicei, `git log` arată istoricul branch-ului pe care ești și nimic altceva. Trei
opțiuni îl transformă într-o hartă a întregului repository:

- `--all` arată commit-urile fiecărui branch, nu doar ale tău;
- `--graph` desenează liniile istoricului lângă commit-uri, cu `|`, `/` și `\`;
- `--oneline` păstrează un commit pe rând, ca desenul să încapă pe ecran.

```bash
git log --graph --oneline --all
```

```text
*   e1f2a3b Merge branch 'login'
|\
| * c4d5e6f Add the login form
* | 7a8b9c0 Fix the menu
|/
* 0d1e2f3 Start the project
```

Hai să-l citim de jos în sus, cum a crescut istoricul. Fiecare `*` e un commit. După
`Start the project`, linia se desparte în două: o parte a primit `Fix the menu`, cealaltă
`Add the login form`. Sus, cele două linii se unesc din nou în commit-ul de merge. E
același desen ca graful din panou, făcut din litere.

Adaugă `--decorate` ca să vezi numele branch-urilor lângă commit-urile lor.

---

## Misiune: Imaginea de ansamblu

Arată istoricul tuturor branch-urilor deodată, desenat ca un graf, câte un rând pentru
fiecare commit.

**Rezultat așteptat**

Vezi cele două commit-uri cu stilul întunecat ale Camillei pe o linie separată, lângă
`main`.
