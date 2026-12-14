```message
Oliver: Salut, o întrebare rapidă. Camille a făcut două commit-uri legate de stil și am nevoie de id-urile lor pentru un raport de bug. Mi le poți găsi?
```

În prima lecție ai cunoscut **git log**: afișează fiecare commit, cel mai nou primul.
Pentru șase commit-uri e în regulă. Dar proiectele adevărate au sute sau mii, mult prea
multe de citit. Așa că `git log` primește **opțiuni**: cuvinte în plus după comandă,
care schimbă ce arată. O opțiune începe cu `-` sau `--`.

Încearcă-le pe fiecare în locul de joacă, pe repo-ul de exerciții. Are cinci commit-uri
făcute de cinci oameni diferiți:

```playground
practice
```

Cea mai folositoare opțiune e `--oneline`. Arată fiecare commit pe un singur rând, doar
cu id-ul scurt și mesajul:

```bash
git log --oneline
```

```text
017afad Add a lesson about loops
d118989 Say hello on the home page
bea0828 Add the scores
018aa37 Add the colours
b07ca94 Start the practice site
```

Îți amintești id-ul scurt? Sunt primele șapte caractere ale id-ului întreg, același cod
pe care îl vezi în panou lângă fiecare punct. Git îl acceptă oriunde merge id-ul
întreg.

Ca să vezi doar cele mai noi câteva commit-uri, dă un număr cu `-n`: `git log -n 3`
arată trei. Există și un fel mai scurt de a-l scrie, `-3`:

```bash
git log --oneline -2
```

```text
017afad Add a lesson about loops
d118989 Say hello on the home page
```

Ca să vezi doar commit-urile unei persoane, folosește `--author`:

```bash
git log --author=Sofia
```

```text
commit 018aa3740f057657b7b3ff89e8cc3bca703f8067
Author: Sofia Rossi <sofia@example.com>
Date:   Tue Feb 3 14:05:00 2026 +0000

    Add the colours
```

Git caută textul ăsta în numele și emailul fiecărui autor, așa că ajunge o parte din
nume: `Sofia` o găsește pe Sofia Rossi.

Poți pune mai multe opțiuni împreună, în orice ordine: `git log --oneline -2` și
`git log -2 --oneline` fac același lucru.

Pe calculatorul tău, când istoricul e mai lung decât ecranul, `git log` îl arată câte o
pagină. Apasă bara de spațiu pentru pagina următoare și `q` ca să te oprești.

---

## Misiune: Commit-urile Camillei

Oliver are nevoie de commit-urile Camillei, doar de ale ei. Afișează-le, fiecare pe
un rând.

**Rezultat așteptat**

Două rânduri, fiecare cu un id scurt și un mesaj, ambele commit-uri făcute de
Camille.
