```message
Sofia: Am scris lecția despre bucle acum câteva săptămâni, dar git log zice că istoria ei începe cu mutarea în lessons/python. Unde a dispărut restul?
```

Un filtru de cale urmărește o singură cale. Când un fișier a fost redenumit,
commit-urile de dinainte de redenumire au schimbat un fișier cu **alt** nume, așa că
nu apar:

```bash
git log --oneline -- lessons/python/loops.md
```

```text
c57a387 Fix a typo in the loops lesson
d151fb2 Move the Python lessons to their own folder
```

**--follow** îi spune lui Git să urmărească fișierul prin redenumirile lui:

```bash
git log --oneline --follow -- lessons/python/print.md
```

Merge pe un singur fișier o dată. Și merge doar pentru că redenumirea a intrat în
commit ca redenumire, cu `git mv` sau cu calea veche și cea nouă adăugate împreună,
cum ai făcut în prima parte.

---

## Misiune: Toată povestea lecției despre bucle

Afișează fiecare commit din istoria lui `lessons/python/loops.md`, inclusiv pe cele de
dinainte de mutare, câte unul pe rând.

**Rezultat așteptat**

Commit-urile lecției despre bucle, cel mai nou primul, inclusiv cel care a adăugat-o
prima dată.
