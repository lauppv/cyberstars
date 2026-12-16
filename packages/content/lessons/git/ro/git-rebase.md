```message
Oliver: Branch-ul tău search a pornit înainte de commit-urile Sofiei și ale Camillei. Înainte să-i fac review, poți să-l muți peste main-ul de azi? Fără commit de merge, te rog.
```

Știi că `git pull --rebase` îți mută commit-urile deasupra celor de pe server.
**git rebase** face același lucru cu orice branch. Ia commit-urile pe care le-a făcut
branch-ul tău de când s-a despărțit și le face din nou, unul câte unul, deasupra
branch-ului pe care îl numești. „Rebase” înseamnă a da ceva o bază nouă, un punct de
pornire nou.

```bash
git switch lists
git rebase main
```

Încearcă în locul de joacă. În repo-ul lui de exerciții ești pe `lists`, care a pornit
înaintea celor mai noi commit-uri ale Sofiei și ale lui Diego de pe `main`. Uită-te întâi
la cele două linii:

```playground
behind-branch
```

```bash
git log --oneline --graph --all --decorate -4
```

```text
* 195d7f2 (main) Add kim to the scores
* a71fcb8 Fix the heading colour
| * 4917e06 (HEAD -> lists) Add a lesson about lists
|/
* 017afad Add a lesson about loops
```

Commit-ul tău și cele două ale lor pornesc din același loc, `017afad`, apoi merg pe
drumuri diferite. Acum fă rebase și uită-te din nou:

```bash
git rebase main
git log --oneline --graph --all --decorate -4
```

```text
* cb1b82c (HEAD -> lists) Add a lesson about lists
* 195d7f2 (main) Add kim to the scores
* a71fcb8 Fix the heading colour
* 017afad Add a lesson about loops
```

Git răspunde `Successfully rebased and updated refs/heads/lists.`, iar cele două linii au
devenit una singură. Commit-ul tău stă deasupra lui `main`. Uită-te la id-ul lui:
`4917e06` a dispărut, iar cel nou e altul (și al tău e diferit de cel de aici). Git chiar a
făcut commit-ul din nou. `main` nu s-a mișcat și nu există niciun commit de merge.

Rezultatul se citește ca și cum ai fi început munca azi, de la cel mai nou `main`: o
singură linie dreaptă, ușor de verificat și ușor de unit mai târziu ca fast-forward.

### Merge sau rebase?

Ambele aduc împreună două linii de muncă. Un merge păstrează ce s-a întâmplat de fapt,
cu un commit de merge acolo unde se unesc liniile. Un rebase îți rescrie commit-urile
într-o linie dreaptă, ca și cum liniile nu s-ar fi despărțit niciodată. Echipele aleg un
stil. Multe fac rebase pe branch-urile lor înainte să le unească.

Regula de dinainte rămâne: fă rebase doar pe commit-uri pe care nu le mai are nimeni. Un
branch pe care lucrează și alții se unește cu merge, niciodată cu rebase.

---

## Misiune: Peste main

Mută branch-ul tău `search` deasupra celui mai nou `main`, fără commit de merge.

**Rezultat așteptat**

`git log --oneline --graph --all` arată cele două commit-uri ale tale de search chiar
deasupra lui `Style the footer`, într-o singură linie dreaptă.
