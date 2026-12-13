```message
Oliver: Salut, o întrebare rapidă. Camille a făcut două commit-uri legate de stil și am nevoie de id-urile lor pentru un raport de bug. Mi le poți găsi?
```

Știi deja **git log**: afișează fiecare commit, cel mai nou primul. Cu un istoric
lung e mult de citit, așa că `git log` primește opțiuni care arată mai puțin.

`--oneline` arată fiecare commit pe un singur rând: id-ul scurt și mesajul:

```bash
git log --oneline
```

```text
4f1c2d9 Fix the login button
a17e0b3 Add a search box
02bc6aa Start the project
```

Id-ul scurt e format din primele șapte caractere ale celui lung. Git îl acceptă
oriunde merge id-ul lung.

`-n` cu un număr arată doar atâtea commit-uri, cele mai noi. `-3` e prescurtarea
pentru `-n 3`:

```bash
git log --oneline -2
```

`--author` arată doar commit-urile unei persoane. Git îl compară cu numele și emailul
autorului, așa că ajunge o parte din nume:

```bash
git log --author=Lena
```

Poți pune opțiunile împreună, în orice ordine. Când istoricul e mai lung decât
ecranul, `git log` îl arată pagină cu pagină: apasă pe space pentru pagina
următoare și pe `q` ca să te oprești.

---

## Misiune: Commit-urile Camillei

Oliver are nevoie de commit-urile Camillei, doar de ale ei. Afișează-le, fiecare pe
un rând.

**Rezultat așteptat**

Două rânduri, fiecare cu un id scurt și un mesaj, ambele commit-uri făcute de
Camille.
