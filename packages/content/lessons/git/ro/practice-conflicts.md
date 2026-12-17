```message
Camille: Branch-ul meu camille-edits se bate cap în cap cu munca lui Diego de pe main, de data asta în două fișiere.
Maya: Am decis la ședință: păstrăm file1 al lui Diego, dar file2 al Camillei. Poți face merge așa?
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

## Misiune: Două fișiere, două alegeri

Fă merge la `camille-edits` în `main`. În `file1` păstrează rândul lui Diego, de pe
`main`; în `file2` păstrează rândul Camillei, de pe `camille-edits`.

**Rezultat așteptat**

Un commit de merge pe `main`, în care `file1` spune `one, by Diego`, `file2` spune
`two, by Camille` și nu e niciun marcaj de conflict nicăieri.
