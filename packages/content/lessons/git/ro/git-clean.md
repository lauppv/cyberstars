```message
Lukas: Ai folderul plin de resturi: un folder build, un log, un fișier tmp. git status nu se mai poate citi. Curăță tot ce Git nu urmărește, dar păstrează-ți schimbarea la footer din style.css!
```

`git restore` aduce înapoi fișiere pe care Git le urmărește. Fișierele pe care Git nu
le-a urmărit niciodată sunt alt fel de dezordine: ce iese din build, loguri, fișiere de
test. **git clean** le șterge.

Le șterge definitiv, fără cale de întoarcere, așa că nu pornește fără un flag. Uită-te
întâi cu `-n` („dry run”, o probă), care doar listează ce ar șterge:

```bash
git clean -n
```

```text
Would remove debug.log
Would remove tmp.txt
```

Pentru **foldere** neurmărite îți trebuie și `-d`. Când lista e bună, `-f` („force”)
șterge:

```bash
git clean -nd
git clean -fd
```

| Flag | Ce face                                              |
| ---- | ---------------------------------------------------- |
| `-n` | doar listează, nu șterge nimic                       |
| `-f` | șterge                                               |
| `-d` | ia și folderele neurmărite                           |
| `-x` | ia și fișierele pe care le ascunde `.gitignore`      |

`git clean` nu se atinge niciodată de fișierele urmărite: schimbările tale din ele
rămân. Rulează-l mereu întâi cu `-n`.

---

## Misiune: Faci curat

Șterge toate fișierele și folderele neurmărite și păstrează-ți schimbarea din
`style.css`.

**Rezultat așteptat**

`build/`, `debug.log` și `tmp.txt` au dispărut, iar `style.css` are încă stilul tău
pentru footer, fără commit.
