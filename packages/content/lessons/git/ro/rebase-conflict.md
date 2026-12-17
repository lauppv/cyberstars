```message
Maya: Diego a făcut titlul mai mare pe main, iar branch-ul tău îl redenumește. Când faci rebase, o să ai un conflict. Păstrează-ți titlul, CyberStars Academy.
```

Un rebase îți face din nou commit-urile unul câte unul, așa că un conflict îl poate opri
la oricare dintre ele. Git îți spune ce commit n-a putut face din nou. Încearcă în locul de
joacă: în repo-ul lui de exerciții, branch-ul tău `greeting` scrie "Hello there" în
titlul paginii principale, iar Diego a făcut același titlu mai apăsat pe `main`. Pe
`greeting`, rulează `git rebase main`. Printre sfaturile lui Git, rândurile astea două
spun ce s-a întâmplat:

```playground
clash
```

```text
CONFLICT (content): Merge conflict in home.html
error: could not apply 37807cb... Say hello there
```

Îl rezolvi ca de obicei: faci fișierul să spună ce trebuie, fără marcaje, și îi dai
`git add`. `home.html` are un singur rând, așa că îl poți scrie din nou întreg, cu `echo`.
Apoi, în loc să faci commit, îi spui rebase-ului să continue:

```bash
git rebase --continue
```

Rebase-ul face commit-ul, cu mesajul lui vechi, și trece la următorul. Când nu mai rămâne
niciunul, a terminat. Dacă vrei să ieși, `git rebase --abort` pune totul înapoi cum era
înainte de rebase, ca `git merge --abort`.

### Părțile sunt invers

Există o surpriză. În timpul unui rebase, Git stă întâi pe `main`, apoi îți adaugă
commit-urile deasupra. Așa că în marcaje, `HEAD` e partea lui **main**, iar cealaltă
parte e commit-ul tău, invers față de un merge. La fel e și cu `git checkout --ours`
(versiunea din main) și `--theirs` (cea din commit-ul tău). Îi încurcă pe toți la
început. Sfatul: citește rândurile dintre marcaje, nu numele de pe ele.

---

## Misiune: Titlul tău deasupra

Mută branch-ul tău `title` deasupra lui `main` și păstrează-ți titlul,
`CyberStars Academy`.

**Rezultat așteptat**

Rebase-ul e terminat, commit-ul tău stă deasupra celui al lui Diego, iar `index.html`
din el are `<h1>CyberStars Academy</h1>`, fără marcaje de conflict.
