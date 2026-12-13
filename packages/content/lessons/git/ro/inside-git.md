```message
Lukas: Înainte să faci vreun commit, aruncă o privire în folderul .git. Când știi unde își ține Git lucrurile, restul cursului o să aibă mult mai mult sens.
```

`git init` a făcut un folder ascuns, `.git`. Folderul ăsta **este** repository-ul:
fiecare commit, fiecare branch și tot istoricul stau în el. Fișierele din jurul lui
sunt doar versiunea la care lucrezi.

```bash
ls .git
```

```text
HEAD  config  description  hooks  index  info  logs  objects  refs
```

Părțile cele mai importante:

| În `.git`     | Ce ține                                                                        |
| ------------- | ------------------------------------------------------------------------------ |
| `objects/`    | fiecare versiune a fiecărui fișier și fiecare commit, comprimate               |
| `refs/heads/` | câte un fișier mic pentru fiecare branch, cu id-ul celui mai nou commit al lui |
| `HEAD`        | branch-ul pe care ești                                                         |
| `index`       | zona de staging, ce intră în următorul commit                                  |
| `config`      | setările repository-ului ăstuia                                                |

Un branch e doar un fișier cu un id în el. Uite:

```bash
cat .git/HEAD
```

```text
ref: refs/heads/main
```

HEAD spune „ești pe `main`”. Iar `main` e și el un fișier:

```bash
cat .git/refs/heads/main
```

```text
5314f7f20ee366191908174abcd59d3c08dd8ae0
```

Id-ul ăla lung e cel mai nou commit de pe `main`. Id-urile scurte din `git log
--oneline` sunt primele lui șapte caractere.

Git îți poate arăta și ce e într-un obiect commit:

```bash
git cat-file -p HEAD
```

```text
tree 038f6b3004ef7887d20acf7286613e1855842ca1
parent 962bf63092559fda84d0d6ff1b9e906dc0cc9b82
author Diego Herrera <diego@example.com> 1772799000 +0000
committer Diego Herrera <diego@example.com> 1772799000 +0000

Add a footer
```

Un commit arată spre un **tree** (folderul așa cum era), spre **părintele** lui
(commit-ul dinaintea lui) și are un autor și un mesaj. Lanțul ăsta de părinți e
istoricul.

Nu modifica niciodată de mână fișierele din `.git`: comenzile Git fac asta pentru
tine, în siguranță.

---

## Misiune: Urmează-l pe HEAD

În repository-ul echipei, află din fișierele din `.git` pe ce branch e HEAD, apoi
citește fișierul branch-ului ca să afli id-ul celui mai nou commit al lui.

**Rezultat așteptat**

Ai afișat ce conține `.git/HEAD` și id-ul întreg al celui mai nou commit de pe branch.
