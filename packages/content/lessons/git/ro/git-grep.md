```message
Diego: Vreau să schimb dark în night peste tot în proiect. Poți s-o faci tu? Un singur commit pentru tot.
```

**git grep** caută un text în fișierele pe care le urmărește Git. E ca `grep -r` din
cursul de Linux, dar mai rapid, și nu intră niciodată în `.git` sau în fișierele pe care
Git le ignoră.

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git grep -n and
```

```text
lists/list1:1:apples and pears
lists/list2:1:pens and paper
note1:1:buy milk, bread and eggs
note2:1:call Sam and Alex
```

Fiecare rând dă fișierul, numărul rândului și rândul propriu-zis. `-n` adaugă numerele
rândurilor, `-l` arată doar numele fișierelor, iar `-i` nu ține cont de literele mari.
Caută în fișierele tale așa cum sunt acum, fie că sunt într-un commit, fie că nu.

Poate căuta și într-un commit mai vechi: dă commit-ul după text.

```bash
git grep -n "milk and bread" HEAD~5
```

```text
HEAD~5:note1:1:buy milk and bread
```

Azi în `note1` scrie `buy milk, bread and eggs`, așa că `git grep "milk and bread"`
singur nu găsește nimic. Cu cinci commit-uri în urmă încă scria asta.

---

## Misiune: Din dark în night

Schimbă fiecare `dark` din fișierele urmărite de Git în `night` și fă commit cu tot, într-un singur commit.

**Rezultat așteptat**

Niciun fișier urmărit nu mai scrie `dark`, fiecare are `night` în locul lui, iar `git status` spune că working tree-ul e curat.
