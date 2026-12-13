```message
Maya: Înainte să scriu "for free" pe pagina principală, ce scria acolo exact? Aș vrea tot fișierul vechi, nu un diff.
```

`git show` poate afișa și un **fișier așa cum era** într-un commit. Pune commit-ul,
două puncte și calea:

```bash
git show HEAD~2:style.css
```

Calea pornește din folderul de sus al repository-ului, oricare ar fi folderul în care
ești. Nu se schimbă nimic în folderul tău: Git doar afișează versiunea veche. Ca s-o
salvezi, trimite-o într-un fișier:

```bash
git show HEAD~2:style.css > old-style.css
```

Ca să găsești commit-ul de folosit, te ajută `git log` cu calea fișierului: commit-ul
dinaintea celui care l-a schimbat are încă versiunea veche. Iar `<commit>~1:` citește
din commit-ul dinaintea oricărui commit pe care îl numești.

---

## Misiune: Pagina principală înainte de "for free"

Afișează tot `index.html` așa cum era chiar înainte de commit-ul Mayei
`Say that it is free`.

**Rezultat așteptat**

Vechiul `index.html`, al cărui text spune `Learn to code in your browser.`
