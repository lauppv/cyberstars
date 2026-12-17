```message
Camille: Ce scria file2 chiar înainte să devină roșu? Tot fișierul, te rog, nu un diff. Vreau să-l compar cu notițele mele.
```

Uneori nu vrei să vezi ce s-a schimbat, ci un fișier întreg așa cum era atunci.
`git show` poate și asta: scrie commit-ul, două puncte `:` și calea fișierului.

```bash
git show HEAD~5:note1
```

Citește-l ca „fișierul `note1`, așa cum era în commit-ul `HEAD~5`”.

Calea pornește mereu din folderul de sus al repository-ului, oricare ar fi folderul în
care ești. Și nu se schimbă nimic în folderul tău: Git doar afișează versiunea veche pe
ecran. Ca s-o păstrezi, trimite-o într-un fișier cu `>`, ca în cursul de Linux:

```bash
git show HEAD~5:note1 > old-note1
```

Cum găsești commit-ul potrivit? `git log` cu calea fișierului arată commit-urile care
l-au schimbat, iar commit-ul **de dinaintea** unei schimbări are încă versiunea veche.
`~1` citește commit-ul de dinaintea oricărui commit pe care îl numești.

Încearcă în locul de joacă. În repo-ul lui de exerciții,
`git log --oneline -- note3` arată `7093d0b Fix note3`, așa că commit-ul chiar dinaintea
lui are încă rândul vechi:

```playground
history
```

```bash
git show 7093d0b~1:note3
```

```text
water the plants
```

`git show HEAD:note3` afișează fișierul cum e acum, cu `on Monday`.

---

## Misiune: file2 înainte de roșu

Afișează tot `file2` cum era chiar înainte de commit-ul care l-a făcut roșu.

**Rezultat așteptat**

Vechiul `file2`, de dinainte de roșu, afișat întreg.
