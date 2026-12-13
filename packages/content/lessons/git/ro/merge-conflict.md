```message
Camille: Am schimbat titlul în CyberStars Academy pe new-title. Îl poți face merge în main?
Diego: Stai, am schimbat și eu titlul, pe main! Cu majuscule.
Maya: Am vorbit despre asta: câștigă titlul Camillei. Fă merge și păstrează CyberStars Academy.
```

Când ambele branch-uri au schimbat **aceleași rânduri**, Git nu are cum să știe ce
versiune vrei. Se oprește în mijlocul merge-ului și îți spune:

```text
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

Ăsta e un **conflict**. Nu s-a stricat nimic: Git doar te roagă să decizi tu.

### În fișier

Git scrie ambele versiuni în fișier, între niște marcaje:

```text
<<<<<<< HEAD
  <h1>Welcome!</h1>
=======
  <h1>Hello there</h1>
>>>>>>> greeting
```

- între `<<<<<<< HEAD` și `=======` e partea ta, branch-ul pe care ești;
- între `=======` și `>>>>>>> greeting` e partea pe care o aduci prin merge.

Deschide fișierul, în panoul de fișiere sau în orice editor, și fă-l cum trebuie să
fie: păstrezi o parte, pe cealaltă sau un amestec. Apoi șterge cele trei rânduri cu
marcaje. Restul fișierului rămâne neatins.

### Termini merge-ul

Îi spui lui Git că ai rezolvat conflictul punând fișierul în staging, apoi faci
commit. Git are deja pregătit un mesaj pentru commit-ul de merge:

```bash
git add index.html
git commit --no-edit
```

`git status` arată un fișier în conflict la "Unmerged paths", așa că e mereu clar ce
mai ai de făcut.

Când vrei o parte întreagă, `git checkout --ours index.html` ia versiunea fișierului
de pe branch-ul tău, iar `git checkout --theirs index.html` pe cea de pe celălalt
branch.

---

## Misiune: Un singur titlu

Fă merge la `new-title` în `main` și păstrează titlul Camillei, `CyberStars Academy`.

**Rezultat așteptat**

`main` are un commit de merge, iar `index.html` din el are
`<h1>CyberStars Academy</h1>`, fără niciun marcaj de conflict rămas.
