```message
Camille: Branch-ul meu new-colours se bate cap în cap cu munca lui Diego de pe main, de data asta în două fișiere.
Maya: Am decis la ședință: păstrăm titlul lui Diego, "CyberStars: Learn by Doing", dar culoarea de fundal a Camillei, #101826. Poți face merge așa?
```

Un merge poate avea conflicte în mai multe fișiere deodată. Git se oprește și le arată
pe toate. În repo-ul de exerciții din locul de joacă, branch-ul `new-look` al Camillei
și munca lui Diego de pe `main` au schimbat aceleași rânduri din două fișiere. Pe
`main`, rulează `git merge new-look`:

```playground
two-files
```

```text
Auto-merging colours.css
CONFLICT (content): Merge conflict in colours.css
Auto-merging home.html
CONFLICT (content): Merge conflict in home.html
Automatic merge failed; fix conflicts and then commit the result.
```

Rezolvi fiecare fișier separat, și faci commit-ul de merge doar după ce le-ai rezolvat
pe toate. Pentru fiecare fișier poți:

- să-l editezi în panoul de fișiere, păstrând ce vrei și ștergând marcajele;
- sau să iei o parte întreagă: `git checkout --ours <file>` păstrează branch-ul pe care
  ești, iar `git checkout --theirs <file>` branch-ul care vine.

Apoi dă `git add` fiecărui fișier. `git status` le arată pe cele rămase la "Unmerged
paths", așa că știi mereu ce mai e. Când nu mai rămâne niciunul, `git commit` termină
merge-ul.

---

## Misiune: Două fișiere, două alegeri

Fă merge la `new-colours` în `main`. În `index.html` păstrează titlul lui Diego, de pe
`main`; în `style.css` păstrează culoarea de fundal a Camillei, de pe `new-colours`.

**Rezultat așteptat**

Un commit de merge pe `main`, în care `index.html` are
`<h1>CyberStars: Learn by Doing</h1>`, `style.css` are `background: #101826;` și nu e
niciun marcaj de conflict nicăieri.
