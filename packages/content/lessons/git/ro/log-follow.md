```message
Sofia: Am făcut file4 acum câteva săptămâni, dar git log zice că istoria lui începe cu mutarea în folder1. Unde a dispărut restul?
```

Un filtru pe cale urmărește un singur nume. Dar când un fișier a fost redenumit,
commit-urile de dinainte de redenumire au schimbat un fișier cu **alt** nume, așa că Git
nu le arată. În repo-ul de exerciții din locul de joacă, Diego a mutat `note3`
într-un folder `done`:

```playground
moved
```

```bash
git log --oneline -- done/note3
```

```text
4067d37 Change done/note3
c219461 Move note3 into done
```

Pare că fișierul s-a născut odată cu mutarea. Asta a încurcat-o pe Sofia cu fișierul ei.

**--follow** îi spune lui Git să urmărească fișierul prin redenumirile lui, cum ai urma
un prieten care s-a mutat, la adresa lui nouă:

```bash
git log --oneline --follow -- done/note3
```

```text
4067d37 Change done/note3
c219461 Move note3 into done
7093d0b Fix note3
14c016b Add note3
```

Acum apar și cele două commit-uri de dinainte de mutare, de când fișierul se numea încă
`note3`. Merge pe câte un singur fișier. Și merge doar pentru că mutarea a intrat în
commit ca o redenumire, cu `git mv` sau cu numele vechi și cel nou adăugate împreună,
cum ai făcut în prima parte.

---

## Misiune: Toată povestea lui file4

Afișează fiecare commit din istoria lui `folder1/file4`, inclusiv pe cele de dinainte
de mutare, fiecare pe un rând.

**Rezultat așteptat**

Commit-urile lui `file4`, cel mai nou primul, inclusiv cel care l-a adăugat prima
dată.
