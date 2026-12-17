```message
Camille: Branch-ul meu camille-edits se ciocnește cu munca lui Diego de pe main, în două fișiere.
Maya: Am hotărât la ședință: la fiecare fișier câștigă cine l-a schimbat ultimul. Poți să faci merge așa?
```

Un merge poate avea conflicte în mai multe fișiere deodată. Git se oprește și le arată
pe toate. În repo-ul de exerciții din locul de joacă, branch-ul `new-look` al Camillei
și munca lui Diego de pe `main` au schimbat aceleași rânduri din două fișiere. Pe
`main`, rulează `git merge new-look`:

```playground
two-files
```

```text
Auto-merging note1
CONFLICT (content): Merge conflict in note1
Auto-merging note2
CONFLICT (content): Merge conflict in note2
Automatic merge failed; fix conflicts and then commit the result.
```

Rezolvi fiecare fișier separat, și faci commit-ul de merge doar după ce le-ai rezolvat
pe toate. Pentru fiecare fișier poți:

- să scrii rândul pe care îl vrei cu `echo "..." > <file>`, care ia și marcajele;
- sau să iei o parte întreagă: `git checkout --ours <file>` păstrează branch-ul pe care
  ești, iar `git checkout --theirs <file>` branch-ul care vine.

Apoi dă `git add` fiecărui fișier. `git status` le arată pe cele rămase la "Unmerged
paths", așa că știi mereu ce mai e. Când nu mai rămâne niciunul, `git commit` termină
merge-ul.

---

## Misiune: Câștigă ultima schimbare

Fă merge la `camille-edits` în `main`. În fiecare fișier cu conflict, păstrează partea al cărei commit pe acel fișier e cel mai nou.

**Rezultat așteptat**

Un commit de merge pe `main`, fiecare fișier cu rândul celei mai noi schimbări, și niciun marcaj de conflict.
