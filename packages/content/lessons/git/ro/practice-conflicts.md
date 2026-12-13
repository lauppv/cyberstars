```message
Camille: Branch-ul meu new-colours se bate cap în cap cu munca lui Diego de pe main, de data asta în două fișiere.
Maya: Am decis la ședință: păstrăm titlul lui Diego, "CyberStars: Learn by Doing", dar culoarea de fundal a Camillei, #101826. Poți face merge așa?
```

Un merge poate da conflict în mai multe fișiere deodată. Git se oprește și le listează
pe toate:

```text
CONFLICT (content): Merge conflict in index.html
CONFLICT (content): Merge conflict in style.css
Automatic merge failed; fix conflicts and then commit the result.
```

Fiecare fișier se rezolvă separat, iar merge-ul primește commit doar după ce le-ai
rezolvat pe toate. Pentru fiecare fișier poți:

- să-l editezi în panoul de fișiere, păstrând ce vrei și ștergând marcajele;
- sau să iei o parte întreagă: `git checkout --ours <file>` păstrează branch-ul pe care
  ești, `git checkout --theirs <file>` branch-ul care vine.

Apoi dai `git add` fiecărui fișier. `git status` le arată pe cele care sunt încă la
"Unmerged paths", așa că știi mereu ce a mai rămas. Când nu mai e niciunul,
`git commit` termină merge-ul.

---

## Misiune: Două fișiere, două alegeri

Fă merge la `new-colours` în `main`. În `index.html` păstrează titlul lui Diego, de pe
`main`; în `style.css` păstrează culoarea de fundal a Camillei, de pe `new-colours`.

**Rezultat așteptat**

Un commit de merge pe `main`, în care `index.html` are
`<h1>CyberStars: Learn by Doing</h1>`, `style.css` are `background: #101826;` și nu e
niciun marcaj de conflict nicăieri.
