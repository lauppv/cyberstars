```message
Maya: Ai învățat toată trusa de unelte, așa că iată primul tău feature adevărat: un contor de serie pe pagina principală, câte zile la rând a învățat un student.
Maya: Am dat push la plan azi-dimineață, în docs/streak.md. Pornește din cel mai nou main, pe un branch al tău, streak. În lecțiile următoare îl construiești, ții pasul cu echipa și îl lansezi.
```

Fiecare proiect din partea asta e o singură bucată de muncă, de la prima comandă până
la capăt, așa cum lucrează echipa de fapt. Într-un proiect, fiecare lecție începe de
unde s-a terminat cea dinainte. Primul e un feature, de la un branch gol până la
release.

Orice muncă nouă începe la fel:

1. iei de pe server cel mai nou `main`, ca să construiești pe ce are echipa azi;
2. faci un branch pentru munca asta, cu numele ei.

```bash
git switch main
git pull
git switch -c search
```

Dacă pornești dintr-un `main` vechi, mai târziu ai mai mult de recuperat și mai multe
conflicte. Dacă pornești chiar pe `main`, munca ta făcută pe jumătate îi încurcă pe
toți.

Dacă nu ești sigur unde ești, `git status` și `git log --oneline -3` îți spun: branch-ul
și cât de departe e de `origin/main`.

---

## Misiune: Un feature nou

Adu planul Mayei în `main`-ul tău, apoi pornește din el un branch `streak`.

**Rezultat așteptat**

Ești pe `streak`, pe același commit ca `main` de pe server, `Plan the streak
counter`.
