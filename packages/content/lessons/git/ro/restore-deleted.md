```message
Maya: Diego a șters contact.html săptămâna trecută, dar încă avem nevoie de el! Poți să-l aduci înapoi, exact cum l-a scris Oliver, și să-i faci commit?
```

Un fișier șters într-un commit dispare din folder și din commit-urile de după, dar
toate commit-urile mai vechi îl au încă. Ca să-l aduci înapoi, îți trebuie ultimul
commit care îl avea: cel **dinaintea** ștergerii.

Întâi găsești ștergerea. `git log` cu calea fișierului listează commit-urile care l-au
schimbat, cu ștergerea prima:

```bash
git log --oneline -- contact.html
```

```text
7d670a0 Remove the contact page
9c25c1a Add the contact page
```

`--diff-filter=D` listează doar commit-urile care l-au șters, util când fișierul s-a
schimbat de multe ori. Apoi iei fișierul din commit-ul dinainte, cu `~1`, cum ai făcut
cu `git restore --source`:

```bash
git restore --source=7d670a0~1 contact.html
```

Fișierul revine în folderul tău, ca un fișier nou căruia îi dai `git add` și commit.

---

## Misiune: Pagina de contact se întoarce

Adu `contact.html` înapoi exact cum era înainte să fie șters și fă-i commit.

**Rezultat așteptat**

Cel mai nou commit adaugă înapoi `contact.html`, la fel ca versiunea lui Oliver.
