```message
Lukas: Ai văzut un istoric plin de commit-uri. Vrei să vezi unde le ține Git? Aruncă o privire în folderul .git. Odată ce știi asta, restul cursului are mult mai mult sens.
```

În lecția despre `git init`, Git a făcut un folder ascuns numit `.git`. Folderul ăsta
**este** repository-ul: fiecare commit și tot istoricul stau în el. Fișierele din jur
sunt doar versiunea la care lucrezi acum.

Hai să deschidem unul, în repo-ul de exerciții din locul de joacă. Toate comenzile din
lecția asta merg acolo, iar repo-ul echipei din dreapta rămâne pentru misiune:

```playground
practice
```

```bash
ls .git
```

```text
COMMIT_EDITMSG
HEAD
branches
config
description
hooks
index
info
logs
objects
refs
```

Nu trebuie să știi fiecare nume. Astea sunt cele care contează:

| În `.git`     | Ce ține                                                     |
| ------------- | ----------------------------------------------------------- |
| `objects/`    | fiecare commit și fiecare versiune a fiecărui fișier        |
| `refs/heads/` | câte un fișier mic pentru fiecare branch, de exemplu `main` |
| `HEAD`        | unde ești acum                                              |
| `index`       | zona de staging, cutia pentru următorul commit              |
| `config`      | setările repository-ului ăstuia                             |

Acum hai să urmăm firul, ca un detectiv. Prima întrebare: unde ești? Întreabă-l pe
`HEAD`. (`cat` afișează un fișier, ca în cursul de Linux.)

```bash
cat .git/HEAD
```

```text
ref: refs/heads/main
```

Înseamnă: „ești pe `main`, du-te și uită-te în fișierul `refs/heads/main`”. Așa că hai
să ne uităm acolo:

```bash
cat .git/refs/heads/main
```

```text
bea0828d63e9cb6dc121e7bbd1ac274d67250ddf
```

Un singur rând: un id întreg de commit. Asta e tot ce e un branch ca `main`: un fișier
mic care ține id-ul celui mai nou commit al lui. Când faci un commit, Git scrie id-ul
nou în fișierul ăsta, și așa urcă eticheta `main` în panou. Iar id-ul scurt din panoul
locului de joacă, `bea0828`, sunt primele șapte caractere din ăsta.

Ultima întrebare: ce e în commit-ul ăla? `git cat-file -p` afișează ce ține Git într-unul
dintre obiectele lui. E ca `cat`, dar pentru fișierele lui Git, iar `-p` îi cere să-l
afișeze frumos:

```bash
git cat-file -p HEAD
```

```text
tree 88e7bef89f975f12f5b41d07bc4ebdce4183c9fa
parent 018aa3740f057657b7b3ff89e8cc3bca703f8067
author Diego Herrera <diego@example.com> 1770222600 +0000
committer Diego Herrera <diego@example.com> 1770222600 +0000

Add the scores
```

Rând cu rând:

- `tree` e id-ul folderului așa cum era în commit-ul ăsta: lista fișierelor lui și a
  versiunilor lor;
- `parent` e id-ul commit-ului de dinaintea lui. Ai cunoscut părinții în lecția despre
  `git commit`: fiecare commit arată înapoi spre cel de dinaintea lui, iar lanțul ăsta e
  istoricul;
- `author` e cine a scris schimbarea, iar `committer` cine a făcut commit-ul. De obicei
  e aceeași persoană. Numărul lung e data, scrisă ca numărul de secunde de la 1 ianuarie
  1970: calculatoarelor le place să numere timpul așa;
- după rândul gol vine mesajul.

Acum ai văzut: un commit e un text scurt, un branch e un fișier cu un id în el, iar HEAD
e un fișier care spune unde ești. Totuși, nu modifica niciodată de mână fișierele
astea. Comenzile lui Git fac asta pentru tine, în siguranță.

---

## Misiune: Urmează-l pe HEAD

În repository-ul echipei, află din fișierele din `.git` pe ce branch e HEAD, apoi
citește fișierul branch-ului ca să afli id-ul celui mai nou commit al lui.

**Rezultat așteptat**

Ai afișat ce conține `.git/HEAD` și id-ul întreg al celui mai nou commit de pe branch.
