```message
Lukas: Ce e azi pe main devine versiunea 2.1. Vreau s-o testez o săptămână și să repar pe ea doar bug-uri, cât timp Diego și Sofia adaugă în continuare lucruri pe main.
Lukas: Așa că fă un branch de release: release-2.1, din main. Pune acolo VERSION la 2.1.0 și dă-i push, ca s-o pot testa.
```

`main` nu stă niciodată pe loc: în fiecare zi ajung pe el funcții noi. Dar o versiune
lansată, cea care pleacă la oamenii care folosesc site-ul, are nevoie de o copie care stă
pe loc, în care intră doar reparații. Copia asta e un **branch de versiune** (release
branch), făcut din `main` când se hotărăște versiunea:

Încearcă în locul de joacă. Repo-ul lui de exerciții e pe un server, ca al echipei, iar
fișierul lui `VERSION` spune `0.1.0`. Fă un branch de versiune pentru versiunea 0.2:

```playground
versioned
```

```bash
git switch -c release-0.2 main
```

`main` de la final spune de unde pornește branch-ul nou.

`main` merge mai departe cu munca pentru versiunea următoare. O reparație făcută pe
branch-ul de versiune e unită mai târziu înapoi în `main`, ca să nu se piardă acolo.

Multe proiecte își țin numărul versiunii într-un fișier, aici `VERSION`. Numerele de
versiune au trei părți, `MAJOR.MINOR.PATCH`: prima crește la schimbări mari, a doua la
funcții noi, iar ultima la reparații. `2.1.0` e prima lansare a lui 2.1, iar reparațiile
ei vor fi `2.1.1`, `2.1.2` și așa mai departe.

În locul de joacă, pune versiunea pe branch-ul de versiune și dă push branch-ului, cum ai
învățat:

```bash
echo 0.2.0 > VERSION
git commit -am "Set the version to 0.2.0"
git push -u origin release-0.2
```

Push-ul răspunde `* [new branch]      release-0.2 -> release-0.2`. În istoric, branch-ul
de versiune e cu un commit deasupra lui `main`, iar `main` a rămas unde era:

```bash
git log --oneline --graph --all --decorate -2
```

```text
* abca0ea (HEAD -> release-0.2, origin/release-0.2) Set the version to 0.2.0
* 19de8db (origin/main, origin/HEAD, main) Set the version to 0.1.0
```

---

## Misiune: Îngheți 2.1

Fă branch-ul `release-2.1` din `main`. Pe el, pune `VERSION` la `2.1.0` și fă commit cu
mesajul `Set the version to 2.1.0`. Dă push la branch pe server, ca să urmărească
`origin/release-2.1`.

**Rezultat așteptat**

Serverul are `release-2.1`: cel mai nou commit de pe `main` și commit-ul tău deasupra,
cu `VERSION` la `2.1.0`. `main` de pe server nu s-a schimbat.
