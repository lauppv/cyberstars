```message
Lukas: E zi de lansare! Ce e acum pe main e versiunea 1.0. O poți marca, ca s-o găsim mereu? Un tag adnotat, v1.0, cu mesajul "First release".
```

Un branch se mută la fiecare commit. Uneori vrei un nume care stă pe un commit pentru
totdeauna: versiunea pe care ai lansat-o. Asta e un **tag**.

```bash
git tag v2.3
```

Asta pune tag-ul `v2.3` pe commit-ul pe care ești. Nu se mută niciodată.

Un tag ca ăsta e doar un nume. Un tag **adnotat** păstrează în plus cine l-a făcut,
când și un mesaj, ca un commit. Pentru release-uri se folosesc tag-uri adnotate:

```bash
git tag -a v2.3 -m "Faster search"
```

`-a` îl face adnotat, iar `-m` dă mesajul, ca la `git commit`.

`git tag` fără niciun nume listează tag-urile, iar `git show v2.3` deschide unul: întâi
mesajul tag-ului, apoi commit-ul pe care stă.

---

## Misiune: Versiunea 1.0

Pune un tag adnotat `v1.0` pe cel mai nou commit de pe `main`, cu mesajul
`First release`.

**Rezultat așteptat**

`git tag` arată `v1.0`, iar `git show v1.0` arată mesajul tău și apoi commit-ul
`Add a footer`.
