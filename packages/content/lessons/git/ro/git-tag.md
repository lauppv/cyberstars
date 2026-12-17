```message
Lukas: Zi de lansare! Versiunea 1.0 e tot ce e până la ultimul commit al Camillei. Commit-ul lui Diego de după el nu e încă testat, deci nu intră. Poți s-o marchezi? Un tag adnotat, v1.0, cu mesajul "First release".
```

Un branch urcă cu fiecare commit. Dar uneori vrei un nume care să stea pe un commit
pentru totdeauna, de exemplu versiunea pe care ai lansat-o în lume. Asta e un **tag**
(etichetă), ca un post-it pe care îl lipești pe o pagină din jurnal.

```bash
git tag v2.3
```

Asta pune tag-ul `v2.3` pe commit-ul pe care ești. Nu se mută niciodată.
`git log --decorate` îl arată lângă commit-ul lui, ca `tag: v2.3`.

Un tag ca ăsta e doar un nume. Un tag **adnotat** mai ține minte cine l-a făcut, când și
un mesaj, ca un commit. A adnota înseamnă a adăuga notițe. Versiunile lansate folosesc
tag-uri adnotate:

```bash
git tag -a v2.3 -m "Faster search"
```

`-a` îl face adnotat, iar `-m` dă mesajul, ca la `git commit`.

`git tag` fără niciun nume arată toate tag-urile. `git show v2.3` deschide unul: întâi
mesajul tag-ului, apoi commit-ul pe care stă.

Un tag poate merge și pe un commit mai vechi: pune commit-ul după nume,
`git tag -a v2.2 HEAD~3 -m "Search"`.

Un tag poate merge și pe un commit mai vechi: pune commit-ul după nume,
`git tag -a v2.2 HEAD~3 -m "Search"`.

Încearcă-le în locul de joacă, pe repo-ul de exerciții. Pune un tag adnotat pe cel mai
nou commit al lui, arată tag-urile și deschide-l cu `git show`: primele rânduri spun
`tag v2.3` și `Tagger: You <you@example.com>`, apoi vine mesajul tău.

```playground
history
```

---

## Misiune: Versiunea 1.0

Pune un tag adnotat `v1.0` cu mesajul `First release` pe ultimul commit care face parte din lansare.

**Rezultat așteptat**

`git show v1.0` arată mesajul tău și apoi commit-ul Camillei `Change file2`.
