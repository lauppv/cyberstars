```message
Maya: Înainte să scriu "for free" pe pagina principală, ce scria acolo exact? Aș vrea tot fișierul vechi, nu un diff.
```

Uneori nu vrei să vezi ce s-a schimbat, ci un fișier întreg așa cum era atunci.
`git show` poate și asta: scrie commit-ul, două puncte `:` și calea fișierului.

```bash
git show HEAD~2:style.css
```

Citește-l ca „fișierul `style.css`, așa cum era în commit-ul `HEAD~2`”.

Calea pornește mereu din folderul de sus al repository-ului, oricare ar fi folderul în
care ești. Și nu se schimbă nimic în folderul tău: Git doar afișează versiunea veche pe
ecran. Ca s-o păstrezi, trimite-o într-un fișier cu `>`, ca în cursul de Linux:

```bash
git show HEAD~2:style.css > old-style.css
```

Cum găsești commit-ul potrivit? `git log` cu calea fișierului arată commit-urile care
l-au schimbat, iar commit-ul **de dinaintea** unei schimbări are încă versiunea veche.
`~1` citește commit-ul de dinaintea oricărui commit pe care îl numești:
`4f1c2d9~1:index.html` e `index.html` chiar înainte de commit-ul `4f1c2d9`.

---

## Misiune: Pagina principală înainte de "for free"

Afișează tot `index.html` așa cum era chiar înainte de commit-ul Mayei
`Say that it is free`.

**Rezultat așteptat**

Vechiul `index.html`, al cărui text spune `Learn to code in your browser.`
