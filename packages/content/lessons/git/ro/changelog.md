```message
Maya: Versiunea 2.1 are nevoie de changelog: ce s-a schimbat de la 2.0, un rând pe commit. Poți să-l pui în CHANGELOG.md și să-i dai commit?
Maya: A, și cine a lucrat cel mai mult de la 2.0? Vreau să-i mulțumesc în postarea despre release.
```

Un **changelog** e o listă cu ce s-a schimbat în fiecare versiune, pentru oamenii care
folosesc proiectul. Git poate scrie mare parte din ea pentru tine.

Un tag e un nume pentru un commit, așa că intervalele merg și cu tag-uri: `v0.1..HEAD`
înseamnă fiecare commit de la versiunea 0.1 încoace. Iar `--format` scrie fiecare commit
cum vrei tu, aici ca element de listă:

Încearcă în locul de joacă, unde repo-ul de exerciții are cinci commit-uri de la tag-ul
lui `v0.1`:

```playground
tagged-history
```

```bash
git log --format='- %s' v0.1..HEAD
```

```text
- Say who to ask for help
- Fix the hello line
- Add a lesson about lists
- Add kim to the scores
- Fix the heading colour
```

În format, `%s` ține locul subiectului. Altele sunt `%an` (numele autorului), `%h`
(id-ul scurt) și `%ad` (data). Adaugă `>` și un nume de fișier ca să trimiți lista
într-un fișier, nu pe ecran.

Ca să numeri cine ce a scris, îl știi pe **git shortlog** din partea despre istoric.
Dă-i intervalul, ca să numere doar acele commit-uri:

```bash
git shortlog -sn v0.1..HEAD
```

```text
     1	Camille Laurent
     1	Diego Herrera
     1	Lukas Weber
     1	Oliver Bennett
     1	Sofia Rossi
```

Aici fiecare coleg a scris câte unul, așa că `-n` îi ordonează după nume.

---

## Misiune: Changelog-ul pentru 2.1

Scrie `CHANGELOG.md` cu câte un rând `- <subiect>` pentru fiecare commit de la `v2.0` încoace, cel mai nou primul, și nimic altceva, și fă commit cu mesajul `Add the changelog`. Apoi află cine a făcut cele mai multe commit-uri de la `v2.0` încoace.

**Rezultat așteptat**

Cel mai nou commit adaugă changelog-ul, un rând pentru fiecare commit de la `v2.0`, iar Git a arătat cine a făcut cele mai multe commit-uri de atunci.
