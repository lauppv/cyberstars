```message
Sofia: Am scris lecția despre bucle acum câteva săptămâni, dar git log zice că istoria ei începe cu mutarea în lessons/python. Unde a dispărut restul?
```

Un filtru pe cale urmărește un singur nume. Dar când un fișier a fost redenumit,
commit-urile de dinainte de redenumire au schimbat un fișier cu **alt** nume, așa că Git
nu le arată:

```bash
git log --oneline -- lessons/python/loops.md
```

```text
c57a387 Fix a typo in the loops lesson
d151fb2 Move the Python lessons to their own folder
```

Pare că fișierul s-a născut odată cu mutarea. Asta a încurcat-o pe Sofia.

**--follow** îi spune lui Git să urmărească fișierul prin redenumirile lui, cum ai urma
un prieten care s-a mutat, la adresa lui nouă:

```bash
git log --oneline --follow -- lessons/python/print.md
```

Merge pe câte un singur fișier. Și merge doar pentru că mutarea a intrat în commit ca o
redenumire, cu `git mv` sau cu numele vechi și cel nou adăugate împreună, cum ai făcut
în prima parte.

---

## Misiune: Toată povestea lecției despre bucle

Afișează fiecare commit din istoria lui `lessons/python/loops.md`, inclusiv pe cele de
dinainte de mutare, fiecare pe un rând.

**Rezultat așteptat**

Commit-urile lecției despre bucle, cel mai nou primul, inclusiv cel care a adăugat-o
prima dată.
