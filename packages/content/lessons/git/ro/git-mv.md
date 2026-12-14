```message
Sofia: Vin mai multe lecții, și nu doar de Python. Poți muta lessons/print.md într-un folder separat, lessons/python? Și fă-i commit, ca toată lumea să primească noua structură.
```

Pentru Git, mutarea sau redenumirea unui fișier înseamnă două schimbări: fișierul e
șters dintr-un loc și adăugat în altul. **git mv** le face pe amândouă deodată și le
pune în staging. „mv” vine de la „move” (a muta).

Iată cum ai muta `scores.txt` din repo-ul de exerciții într-un folder nou, `data`.
Încearcă în locul de joacă:

```playground
practice
```

```bash
mkdir -p data
git mv scores.txt data/scores.txt
git status
```

`git mv` nu face foldere, așa că `mkdir -p` face întâi folderul nou. Apoi `git status`
arată o redenumire, gata de commit:

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	renamed:    scores.txt -> data/scores.txt
```

În panoul locului de joacă, fișierul apare la În staging cu un `R`, de la „renamed”
(redenumit).

Ai putea muta fișierul și altfel, cu comanda `mv` sau dintr-un manager de fișiere, și
apoi să dai `git add` și numelui vechi, și celui nou. Git vede că e același conținut și
îl numește tot redenumire. (Merge și `git add -A`: pune în staging fiecare schimbare din
tot repository-ul, inclusiv fișierele noi și cele șterse.) `git mv` e doar calea
scurtă.

De ce contează? Pentru că atunci Git știe că e același fișier cu un nume nou, iar
`git log` îi poate urmări istoricul prin mutare. Vezi cum în partea următoare.

---

## Misiune: Un folder pentru Python

Mută `lessons/print.md` în `lessons/python/print.md` și fă commit la mutare.

**Rezultat așteptat**

Cel mai nou commit redenumește `lessons/print.md` în `lessons/python/print.md` și nu
mai e nimic de pus în commit.
