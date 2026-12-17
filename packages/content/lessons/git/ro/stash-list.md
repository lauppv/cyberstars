```message
Diego: Ai pus deoparte două lucruri săptămâna trecută, nu? Link-urile din footer sunt gata acum, poți să le aduci înapoi? Meniul lasă-l deoparte, încă e un haos.
```

Poți face stash de mai multe ori. Fiecare stash ajunge deasupra unui teanc, ca farfuriile
dintr-un dulap: cel mai nou e sus. **git stash list** arată teancul, cel mai nou primul.
Încearcă în locul de joacă, unde repo-ul de exerciții are două stash-uri, o casetă de
căutare și culori noi:

```bash
git stash list
```

```playground
two-stashes
```

```text
stash@{0}: WIP on main: 017afad Add a lesson about loops
stash@{1}: WIP on main: 017afad Add a lesson about loops
```

`stash@{0}` e cel mai nou stash, iar `stash@{1}` cel de dinaintea lui. Numărul dintre
acolade e locul lui în teanc, numărat de sus, începând de la 0.

Dar uite: ambele spun "WIP on main", ceea ce nu-ți spune nimic despre ce e înăuntru. Așa
că dă-i fiecărui stash un mesaj când îl faci, iar lista le deosebește:

```bash
git stash push -m "new search box"
```

Ca să alegi un stash anume, dă-i numele comenzilor de stash:

| Comandă                       | Ce face                                 |
| ----------------------------- | --------------------------------------- |
| `git stash show -p stash@{1}` | arată ce e în el                        |
| `git stash apply stash@{1}`   | îl pune înapoi și îl păstrează în teanc |
| `git stash pop stash@{1}`     | îl pune înapoi și îl scoate din teanc   |
| `git stash drop stash@{1}`    | îl aruncă                               |

Atenție, numerele se mută: odată ce `stash@{0}` pleacă din teanc, cel de sub el devine
`stash@{0}`. Așa că rulează din nou `git stash list` înainte de comanda următoare.

---

## Misiune: Doar footer-ul

Adu link-urile din footer înapoi în folder și scoate-le din grămada de stash-uri. Meniul trebuie să rămână deoparte.

**Rezultat așteptat**

`index.html` are link-urile din footer, iar grămada de stash-uri are doar meniul.
