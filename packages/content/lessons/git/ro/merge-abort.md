```message
Maya: Stai! Nu termina merge-ul ăla. Camille și Diego încă discută despre titlu. Pune main înapoi cum era înainte de merge, îl facem mâine.
```

Ai început un merge, ai dat de un conflict, iar acum nu mai vrei să continui. Poate nu
știi încă să-l rezolvi, sau trebuie să decidă altcineva întâi. Poți oricând să te
retragi:

```bash
git merge --abort
```

Git pune totul înapoi exact cum era chiar înainte de `git merge`: fișierele, zona de
staging, branch-ul. Nu se face niciun commit de merge, iar marcajele de conflict
dispar. „Abort” înseamnă a opri ceva și a te întoarce.

De unde știi că ești în mijlocul unui merge? `git status` îți spune sus: "You have
unmerged paths", cu un sfat să rezolvi conflictele sau să renunți. Încearcă în locul de
joacă, unde un merge al branch-ului `greeting` din repo-ul de exerciții s-a oprit la un
conflict în `home.html`:

```playground
mid-merge
```

```text
On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   home.html

no changes added to commit (use "git add" and/or "git commit -a")
```

Rulează acolo `git merge --abort`, iar `git status` spune din nou "nothing to commit,
working tree clean".

E un obicei bun: când un merge o ia într-o direcție la care nu te așteptai, renunță la
el, uită-te liniștit la cele două branch-uri și încearcă din nou.

---

## Misiune: Nu azi

Un merge al lui `new-title` e făcut pe jumătate, cu un conflict în `index.html`. Renunță
la el.

**Rezultat așteptat**

`git status` spune că folderul de lucru e curat, iar `main` e pe commit-ul lui Diego,
cum era înainte de merge.
