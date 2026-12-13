```message
Maya: Se întâmplă multe în repo săptămâna asta. Înainte de standup, poți să-ți faci o imagine cu toate branch-urile deodată?
```

`git log` arată istoricul branch-ului pe care ești. Trei opțiuni îl transformă într-o
hartă a întregului repository:

- `--all` arată commit-urile de pe toate branch-urile, nu doar de pe al tău;
- `--graph` desenează liniile istoricului lângă commit-uri, cu `|`, `/` și `\`;
- `--oneline` ține câte un commit pe rând, ca să încapă imaginea.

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

Fiecare `*` e un commit. O linie care pleacă într-o parte e un branch, iar două linii
care se unesc sunt un merge. E aceeași imagine ca graful de deasupra terminalului, doar
că în text.

Adaugă `--decorate` ca să vezi numele branch-urilor lângă commit-urile lor.

---

## Misiune: Imaginea de ansamblu

Arată istoricul tuturor branch-urilor deodată, desenat ca un graf, câte un rând pentru
fiecare commit.

**Rezultat așteptat**

Vezi cele două commit-uri cu stilul întunecat ale Camillei pe o linie separată, lângă
`main`.
