```message
Camille: Am pus literă mare la cuvântul din file1, pe branch-ul meu, capital-one.
Diego: Iar eu l-am făcut albastru, pe al meu: blue-one.
Maya: Amândouă sunt bune. Le vreau pe amândouă în main.
```

Și dacă ambele branch-uri au schimbat **aceleași rânduri**? Atunci Git nu poate ști ce
versiune vrei. Se oprește în mijlocul merge-ului și îți spune:

Încearcă în locul de joacă. În repo-ul lui de exerciții, `note1` are un singur rând.
Camille l-a schimbat în "Hello there" pe un branch, `greeting`, iar Diego a schimbat
același rând în "Welcome!" pe `main`. Pe `main`, rulează `git merge greeting`:

```playground
two-titles
```

```text
Auto-merging note1
CONFLICT (content): Merge conflict in note1
Automatic merge failed; fix conflicts and then commit the result.
```

Asta e un **conflict**. Nu-ți face griji, nimic nu e stricat. Git te roagă pur și simplu
să decizi tu, pentru că e proiectul tău, nu al lui Git.

### În fișier

Git scrie ambele versiuni în fișier, între niște rânduri-marcaj. `cat note1` în locul
de joacă le arată:

```text
<<<<<<< HEAD
Welcome!
=======
Hello there
>>>>>>> greeting
```

- între `<<<<<<< HEAD` și `=======` e partea ta: branch-ul pe care ești;
- între `=======` și `>>>>>>> greeting` e partea pe care o aduci, aici branch-ul
  `greeting`.

Acum fă fișierul să spună ce trebuie: o parte, cealaltă parte sau un amestec din
ambele, fără niciun rând-marcaj rămas. Fișierul are un singur rând, așa că îl poți
scrie din nou din terminal, cu `echo`:

```bash
echo "Hello there" > note1
```

`echo` afișează textul dintre ghilimele, iar `>` îl trimite în fișier în loc de ecran.
Ce era în fișier, cu marcaje cu tot, e înlocuit. Rulează `cat note1` ca să verifici că
a rămas doar rândul tău.

### Termini merge-ul

Spune-i lui Git că ai rezolvat conflictul punând fișierul în staging, apoi fă commit-ul.
Git are deja pregătit un mesaj pentru commit-ul de merge, iar `--no-edit` îl păstrează:

```bash
git add note1
git commit --no-edit
```

Cât timp un merge e oprit, `git status` arată fiecare fișier încă în conflict la
"Unmerged paths", așa că e mereu clar ce mai e de făcut:

```text
Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   note1
```

Când vrei o parte întreagă, există o scurtătură: `git checkout --ours note1` ia
versiunea fișierului de pe branch-ul tău, iar `git checkout --theirs note1` pe cea de
pe celălalt branch.

---

## Misiune: Ambele idei

Fă merge la ambele branch-uri în `main`. `file1` trebuie să păstreze ambele schimbări,
pe un singur rând.

**Rezultat așteptat**

Ambele branch-uri sunt în istoricul lui `main`, iar `file1` are un singur rând, cu ambele
schimbări și fără marcaje de conflict.
