```message
Lukas: Folderul tău e plin de resturi de la testele de ieri: git status nu se mai poate citi. Doar file5 e muncă adevărată, Maya îl vrea în proiect. Tot ce nu urmărește Git poate să dispară. Și nu pierde schimbarea din file2, încă nu e gata de commit.
```

`git restore` aduce înapoi fișiere pe care Git le urmărește. Fișierele pe care Git nu
le-a urmărit niciodată sunt alt fel de dezordine: lucruri lăsate în urmă de programele
tale, ca rezultatul unui build, loguri și fișiere de test. **git clean** le șterge.

Le șterge definitiv, fără cale de întoarcere, nici măcar cu Git. De aceea refuză să
ruleze fără o opțiune. Întâi uită-te cu `-n`, o „repetiție” (dry run): doar arată ce ar
șterge, ca o repetiție înainte de spectacol. Încearcă în locul de joacă: repo-ul lui de exerciții
are două fișiere vechi, `note4` și `note5`, și un folder `old` aruncate prin el, plus o
schimbare în `note1`:

```playground
leftovers
```

```bash
git clean -n
```

```text
Would remove note4
Would remove note5
```

Folderele pe care Git nu le urmărește au nevoie și de `-d`. Când lista arată bine, `-f`
(„force”, forțat) chiar șterge:

```bash
git clean -nd
git clean -fd
```

```text
Removing note4
Removing note5
Removing old/
```

După el, `git status` în locul de joacă arată doar `note1`: schimbarea dintr-un
fișier urmărit rămâne.

| Opțiune | Ce face                                                               |
| ------- | --------------------------------------------------------------------- |
| `-n`    | doar arată, nu șterge nimic                                           |
| `-f`    | șterge                                                                |
| `-d`    | ia și folderele neurmărite                                            |
| `-x`    | ia și fișierele pe care Git are ordin să le ignore (lecția următoare) |

`git clean` nu atinge niciodată fișierele urmărite, așa că schimbările tale din ele
rămân. Rulează-l mereu întâi cu `-n`.

---

## Misiune: Fă curat

Fă commit doar cu `file5`. Apoi șterge toate celelalte fișiere și foldere neurmărite. Schimbarea ta din `file2` rămâne, fără commit.

**Rezultat așteptat**

Cel mai nou commit adaugă doar `file5`; resturile au dispărut, iar `git status` arată ca schimbat doar `file2`.
