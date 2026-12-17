```message
Maya: Ai învățat toată trusa de unelte, așa că iată prima ta funcționalitate adevărată: un contor de zile la rând pe pagina principală, câte zile la rând a învățat un elev.
Maya: Am pus planul în docs/streak.md azi-dimineață. Pornește de la cel mai nou main, pe un branch al tău, streak. Pagina despre echipă poate să aștepte pe branch-ul ei. În lecțiile următoare construiești contorul, te pui la zi cu echipa și îl lansezi.
```

Bine ai venit în ultima parte. Fiecare proiect de aici e o bucată de muncă adevărată, de
la prima comandă până la final, cum lucrează cu adevărat echipa. Într-un proiect,
fiecare lecție începe de unde s-a terminat cea dinainte. Primul proiect e o funcție
nouă, de la un branch gol până la lansare.

Orice bucată nouă de muncă începe la fel:

1. iei cel mai nou `main` de pe server, ca să construiești pe ce are echipa azi;
2. faci un branch pentru muncă, numit după ea.

```bash
git switch main
git pull
git switch -c search
```

De ce ambii pași? Dacă pornești dintr-un `main` vechi, ai mai mult de recuperat mai
târziu și mai multe conflicte. Dacă pornești chiar pe `main`, munca ta pe jumătate le
stă tuturor în cale.

Nu știi sigur unde ești? `git status` și `git log --oneline -3` îți spun: branch-ul pe
care ești și cât de departe e de `origin/main`.

---

## Misiune: O funcționalitate nouă

Pornește un branch `streak` de la cel mai nou `main`, cu planul Mayei în el. Pagina despre echipă rămâne pe branch-ul ei.

**Rezultat așteptat**

Ești pe `streak`, pe același commit ca `main` de pe server, `Plan the streak counter`, iar `about-page` are încă commit-ul tău.
