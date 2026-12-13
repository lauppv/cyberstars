```message
Diego: Săptămâna trecută ai pus două lucruri în stash, nu? Link-urile din footer sunt gata acum, poți să le aduci înapoi? Lasă meniul în stash, încă e un haos.
```

Poți face stash de mai multe ori. Fiecare stash se pune deasupra unei grămezi, iar
**git stash list** îți arată grămada, cel mai nou întâi:

```bash
git stash list
```

```text
stash@{0}: WIP on main: 5314f7f Add a footer
stash@{1}: WIP on main: 5314f7f Add a footer
```

"WIP on main" nu spune nimic despre ce e înăuntru. Dă fiecărui stash un mesaj când îl
faci și lista le va deosebi:

```bash
git stash push -m "new search box"
```

`stash@{0}` e cel mai nou, `stash@{1}` cel dinaintea lui. Dă numele comenzilor de
stash ca să alegi unul:

| Comandă                       | Ce face                                   |
| ----------------------------- | ----------------------------------------- |
| `git stash show -p stash@{1}` | arată ce e în el                          |
| `git stash apply stash@{1}`   | îl pune înapoi și îl păstrează în grămadă |
| `git stash pop stash@{1}`     | îl pune înapoi și îl scoate din grămadă   |
| `git stash drop stash@{1}`    | îl aruncă                                 |

Numerele se mută: după ce pleacă `stash@{0}`, cel de sub el devine `stash@{0}`. Rulează
din nou `git stash list` înainte de următoarea comandă.

---

## Misiune: Doar footer-ul

Adu înapoi în folder link-urile din footer și scoate-le din grămada de stash-uri.
Meniul trebuie să rămână în stash.

**Rezultat așteptat**

`index.html` are link-urile din footer, iar `git stash list` arată doar meniul.
