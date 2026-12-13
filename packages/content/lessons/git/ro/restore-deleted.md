```message
Maya: Diego a șters contact.html săptămâna trecută, dar încă avem nevoie de el! Poți să-l aduci înapoi, exact cum l-a scris Oliver, și să-i faci commit?
```

Un fișier șters într-un commit dispare din folderul tău și din commit-urile de după. Dar
fiecare commit mai vechi îl are încă. Ca să-l aduci înapoi, ai nevoie de ultimul commit
care încă îl avea: cel chiar **de dinaintea** ștergerii.

Întâi găsește ștergerea. `git log` cu calea fișierului arată commit-urile care l-au
schimbat, ștergerea prima:

```bash
git log --oneline -- contact.html
```

```text
7d670a0 Remove the contact page
9c25c1a Add the contact page
```

Când fișierul s-a schimbat de multe ori, `--diff-filter=D` arată doar commit-urile care
l-au șters (`D` de la „deleted”). Apoi ia fișierul din commit-ul de dinaintea ștergerii,
cu `~1`, cum ai făcut cu `git restore --source`:

```bash
git restore --source=7d670a0~1 contact.html
```

Citește-l așa: „adu înapoi `contact.html` cum era cu un commit înainte de `7d670a0`”.
Fișierul revine în folderul tău ca fișier nou, gata pentru `git add` și commit.

---

## Misiune: Pagina de contact se întoarce

Adu `contact.html` înapoi exact cum era înainte să fie șters și fă-i commit.

**Rezultat așteptat**

Cel mai nou commit adaugă înapoi `contact.html`, la fel ca versiunea lui Oliver.
