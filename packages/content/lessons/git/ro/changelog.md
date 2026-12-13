```message
Maya: Versiunea 2.1 are nevoie de changelog: ce s-a schimbat de la 2.0, un rând pe commit. Poți să-l pui în CHANGELOG.md și să-i dai commit?
Maya: A, și cine a lucrat cel mai mult de la 2.0? Vreau să-i mulțumesc în postarea despre release.
```

Un **changelog** e o listă cu ce s-a schimbat în fiecare versiune, pentru oamenii care
folosesc proiectul. Git poate scrie mare parte din ea pentru tine.

Un tag e un nume pentru un commit, așa că intervalele merg și cu tag-uri: `v2.0..HEAD`
înseamnă fiecare commit de la versiunea 2.0 încoace. Iar `--format` scrie fiecare commit
cum vrei tu, aici ca element de listă:

```bash
git log --format='- %s' v2.0..HEAD
```

În format, `%s` ține locul subiectului. Altele sunt `%an` (numele autorului), `%h`
(id-ul scurt) și `%ad` (data). Adaugă `>` și un nume de fișier ca să trimiți lista
într-un fișier, nu pe ecran.

Ca să numeri cine ce a scris, îl știi pe **git shortlog** din partea despre istoric.
Dă-i intervalul, ca să numere doar acele commit-uri:

```bash
git shortlog -sn v2.0..HEAD
```

```text
     3	Sofia Rossi
     2	Diego Herrera
     1	Maya Thompson
     1	Oliver Bennett
```

---

## Misiune: Changelog-ul pentru 2.1

Scrie `CHANGELOG.md` cu câte un rând `- <subject>` pentru fiecare commit de la `v2.0`,
cele mai noi primele, și nimic altceva. Fă-i commit cu mesajul `Add the changelog`.
Apoi arată cine a făcut cele mai multe commit-uri de la `v2.0`.

**Rezultat așteptat**

Cel mai nou commit adaugă `CHANGELOG.md` cu cele șapte rânduri, iar Git a arătat-o
prima pe Sofia Rossi, cu 3 commit-uri.
