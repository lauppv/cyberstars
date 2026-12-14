```message
Sofia: Am scris lecția despre bucle acum câteva săptămâni, dar git log zice că istoria ei începe cu mutarea în lessons/python. Unde a dispărut restul?
```

Un filtru pe cale urmărește un singur nume. Dar când un fișier a fost redenumit,
commit-urile de dinainte de redenumire au schimbat un fișier cu **alt** nume, așa că Git
nu le arată. În repo-ul de exerciții din locul de joacă, Diego a mutat `scores.txt`
într-un folder `data`:

```playground
moved
```

```bash
git log --oneline -- data/scores.txt
```

```text
13be723 Add lee to the scores
442d8b0 Move the scores into a data folder
```

Pare că fișierul s-a născut odată cu mutarea. Asta a încurcat-o pe Sofia cu lecția ei.

**--follow** îi spune lui Git să urmărească fișierul prin redenumirile lui, cum ai urma
un prieten care s-a mutat, la adresa lui nouă:

```bash
git log --oneline --follow -- data/scores.txt
```

```text
13be723 Add lee to the scores
442d8b0 Move the scores into a data folder
72fba96 Add kim to the scores
bea0828 Add the scores
```

Acum apar și cele două commit-uri de dinainte de mutare, de când fișierul se numea încă
`scores.txt`. Merge pe câte un singur fișier. Și merge doar pentru că mutarea a intrat în commit ca o
redenumire, cu `git mv` sau cu numele vechi și cel nou adăugate împreună, cum ai făcut
în prima parte.

---

## Misiune: Toată povestea lecției despre bucle

Afișează fiecare commit din istoria lui `lessons/python/loops.md`, inclusiv pe cele de
dinainte de mutare, fiecare pe un rând.

**Rezultat așteptat**

Commit-urile lecției despre bucle, cel mai nou primul, inclusiv cel care a adăugat-o
prima dată.
