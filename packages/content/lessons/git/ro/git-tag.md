```message
Lukas: E zi de lansare! Ce e acum pe main e versiunea 1.0. O poți marca, ca s-o găsim mereu? Un tag adnotat, v1.0, cu mesajul "First release".
```

Un branch urcă cu fiecare commit. Dar uneori vrei un nume care să stea pe un commit
pentru totdeauna, de exemplu versiunea pe care ai lansat-o în lume. Asta e un **tag**
(etichetă), ca un post-it pe care îl lipești pe o pagină din jurnal.

```bash
git tag v2.3
```

Asta pune tag-ul `v2.3` pe commit-ul pe care ești. Nu se mută niciodată. În panou, un tag
apare lângă commit-ul lui cu o mică iconiță de etichetă.

Un tag ca ăsta e doar un nume. Un tag **adnotat** mai ține minte cine l-a făcut, când și
un mesaj, ca un commit. A adnota înseamnă a adăuga notițe. Versiunile lansate folosesc
tag-uri adnotate:

```bash
git tag -a v2.3 -m "Faster search"
```

`-a` îl face adnotat, iar `-m` dă mesajul, ca la `git commit`.

`git tag` fără niciun nume arată toate tag-urile. `git show v2.3` deschide unul: întâi
mesajul tag-ului, apoi commit-ul pe care stă.

Încearcă-le în locul de joacă, pe repo-ul de exerciții. Pune un tag adnotat pe cel mai
nou commit al lui, arată tag-urile și deschide-l cu `git show`: primele rânduri spun
`tag v2.3` și `Tagger: You <you@example.com>`, apoi vine mesajul tău.

```playground
history
```

---

## Misiune: Versiunea 1.0

Pune un tag adnotat `v1.0` pe cel mai nou commit de pe `main`, cu mesajul
`First release`.

**Rezultat așteptat**

`git tag` arată `v1.0`, iar `git show v1.0` arată mesajul tău și apoi commit-ul
`Add a footer`.
