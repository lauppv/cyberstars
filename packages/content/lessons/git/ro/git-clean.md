```message
Lukas: Ai folderul plin de resturi: un folder build, un log, un fișier tmp. git status nu se mai poate citi. Curăță tot ce Git nu urmărește, dar păstrează-ți schimbarea la footer din style.css!
```

`git restore` aduce înapoi fișiere pe care Git le urmărește. Fișierele pe care Git nu
le-a urmărit niciodată sunt alt fel de dezordine: lucruri lăsate în urmă de programele
tale, ca rezultatul unui build, loguri și fișiere de test. **git clean** le șterge.

Le șterge definitiv, fără cale de întoarcere, nici măcar cu Git. De aceea refuză să
ruleze fără o opțiune. Întâi uită-te cu `-n`, o „repetiție” (dry run): doar arată ce ar
șterge, ca o repetiție înainte de spectacol.

```bash
git clean -n
```

```text
Would remove debug.log
Would remove tmp.txt
```

Folderele pe care Git nu le urmărește au nevoie și de `-d`. Când lista arată bine, `-f`
(„force”, forțat) chiar șterge:

```bash
git clean -nd
git clean -fd
```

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

Șterge toate fișierele și folderele neurmărite și păstrează-ți schimbarea din
`style.css`.

**Rezultat așteptat**

`build/`, `debug.log` și `tmp.txt` au dispărut, iar `style.css` are încă stilul tău
pentru footer, fără commit.
