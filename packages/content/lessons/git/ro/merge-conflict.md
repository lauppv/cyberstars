```message
Camille: Am schimbat titlul în CyberStars Academy pe new-title. Îl poți face merge în main?
Diego: Stai, am schimbat și eu titlul, pe main! Cu majuscule.
Maya: Am vorbit despre asta: câștigă titlul Camillei. Fă merge și păstrează CyberStars Academy.
```

Și dacă ambele branch-uri au schimbat **aceleași rânduri**? Atunci Git nu poate ști ce
versiune vrei. Se oprește în mijlocul merge-ului și îți spune:

Încearcă în locul de joacă. În repo-ul lui de exerciții, Camille a schimbat titlul paginii
principale în "Hello there" pe un branch, `greeting`, iar Diego a schimbat același rând
în "Welcome!" pe `main`. Pe `main`, rulează `git merge greeting`:

```playground
two-titles
```

```text
Auto-merging home.html
CONFLICT (content): Merge conflict in home.html
Automatic merge failed; fix conflicts and then commit the result.
```

Asta e un **conflict**. Nu-ți face griji, nimic nu e stricat. Git te roagă pur și simplu
să decizi tu, pentru că e proiectul tău, nu al lui Git.

### În fișier

Git scrie ambele versiuni în fișier, între niște rânduri-marcaj. `cat home.html` în
locul de joacă le arată:

```text
<<<<<<< HEAD
  <h1>Welcome!</h1>
=======
  <h1>Hello there</h1>
>>>>>>> greeting
```

- între `<<<<<<< HEAD` și `=======` e partea ta: branch-ul pe care ești;
- între `=======` și `>>>>>>> greeting` e partea pe care o aduci, aici branch-ul
  `greeting`.

Deschide fișierul, în panoul de fișiere sau în orice editor, și fă-l să spună ce
trebuie: păstrează o parte, cealaltă parte sau un amestec din ambele. Apoi șterge cele
trei rânduri-marcaj. Nimic altceva din fișier nu e atins. În panou, un fișier în
conflict are un `U`, de la „unmerged” (neunit).

### Termini merge-ul

Spune-i lui Git că ai rezolvat conflictul punând fișierul în staging, apoi fă commit-ul.
Git are deja pregătit un mesaj pentru commit-ul de merge, iar `--no-edit` îl păstrează:

```bash
git add home.html
git commit --no-edit
```

`git status` arată fiecare fișier încă în conflict la "Unmerged paths", așa că e mereu
clar ce mai e de făcut.

Când vrei o parte întreagă, există o scurtătură: `git checkout --ours home.html` ia
versiunea fișierului de pe branch-ul tău, iar `git checkout --theirs home.html` pe cea
de pe celălalt branch.

---

## Misiune: Un singur titlu

Fă merge la `new-title` în `main` și păstrează titlul Camillei, `CyberStars Academy`.

**Rezultat așteptat**

`main` are un commit de merge, iar `index.html` din el are
`<h1>CyberStars Academy</h1>`, fără niciun marcaj de conflict rămas.
