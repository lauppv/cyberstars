```message
Sofia: Repo-ul se tot mărește. Poți muta file3 într-un folder nou, folder1? Și fă-i commit, ca toată lumea să primească noua structură.
```

Pentru Git, mutarea sau redenumirea unui fișier înseamnă două schimbări: fișierul e
șters dintr-un loc și adăugat în altul. **git mv** le face pe amândouă deodată și le
pune în staging. „mv” vine de la „move” (a muta).

Iată cum ai muta `note3` din repo-ul de exerciții într-un folder nou, `done`.
Încearcă în locul de joacă:

```playground
practice
```

```bash
mkdir -p done
git mv note3 done/note3
git status
```

`git mv` nu face foldere, așa că `mkdir -p` face întâi folderul nou. Apoi `git status`
arată o redenumire, gata de commit:

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	renamed:    note3 -> done/note3
```

Ai putea muta fișierul și altfel, cu comanda `mv` sau dintr-un manager de fișiere, și
apoi să dai `git add` și numelui vechi, și celui nou. Git vede că e același conținut și
îl numește tot redenumire. (Merge și `git add -A`: pune în staging fiecare schimbare din
tot repository-ul, inclusiv fișierele noi și cele șterse.) `git mv` e doar calea
scurtă.

De ce contează? Pentru că atunci Git știe că e același fișier cu un nume nou, iar
`git log` îi poate urmări istoricul prin mutare. Vezi cum în partea următoare.

---

## Misiune: Un folder nou

Mută `file3` în `folder1/file3` și fă commit la mutare.

**Rezultat așteptat**

Cel mai nou commit redenumește `file3` în `folder1/file3` și nu
mai e nimic de pus în commit.
