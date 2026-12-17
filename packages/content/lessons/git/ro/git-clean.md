```message
Lukas: Ai folderul plin de resturi: file4, file5 și folder1. git status nu se mai poate citi. Curăță tot ce Git nu urmărește, dar păstrează-ți schimbarea din file2!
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

## Misiune: Faci curat

Șterge toate fișierele și folderele neurmărite și păstrează-ți schimbarea din `file2`.

**Rezultat așteptat**

`file4`, `file5` și `folder1/` au dispărut, iar `file2` are încă schimbarea ta, fără
commit.
