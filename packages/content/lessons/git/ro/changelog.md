```message
Maya: Versiunea 2.1 are nevoie de changelog: ce s-a schimbat de la 2.0, un rând pe commit. Poți să-l pui în CHANGELOG.md și să-i dai commit?
Maya: A, și cine a lucrat cel mai mult de la 2.0? Vreau să-i mulțumesc în postarea despre release.
```

Un tag e un commit, așa că intervalele merg și cu tag-uri: `v2.0..HEAD` înseamnă toate
commit-urile de la 2.0 încoace. `--format` scrie fiecare commit cum vrei tu, aici ca
element de listă:

```bash
git log --format='- %s' v2.0..HEAD
```

`%s` e subiectul; altele sunt `%an` (autorul), `%h` (id-ul scurt) și `%ad` (data). Cu
`>`, lista ajunge într-un fișier în loc de ecran.

Ca să numeri cine ce a scris, **git shortlog** grupează commit-urile după autor. `-s`
dă doar numărul lor, `-n` le sortează după el:

```bash
git shortlog -sn v2.0..HEAD
```

```text
     3	Sofia Rossi
     2	Diego Herrera
     1	Maya Thompson
     1	Oliver Bennett
```

Dă-i lui `shortlog` un interval sau un branch: fără ele, într-un terminal ca ăsta,
așteaptă un log la intrare și nu afișează nimic.

---

## Misiune: Changelog-ul pentru 2.1

Scrie `CHANGELOG.md` cu câte un rând `- <subject>` pentru fiecare commit de la `v2.0`,
cele mai noi primele, și nimic altceva. Fă-i commit cu mesajul `Add the changelog`.
Apoi arată cine a făcut cele mai multe commit-uri de la `v2.0`.

**Rezultat așteptat**

Cel mai nou commit adaugă `CHANGELOG.md` cu cele șapte rânduri, iar Git a arătat-o
prima pe Sofia Rossi, cu 3 commit-uri.
