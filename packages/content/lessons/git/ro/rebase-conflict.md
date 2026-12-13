```message
Maya: Diego a făcut titlul mai mare pe main, iar branch-ul tău îl redenumește. Când faci rebase, o să ai un conflict. Păstrează-ți titlul, CyberStars Academy.
```

Un rebase îți face din nou commit-urile unul câte unul, așa că un conflict îl poate
opri la oricare dintre ele. Git spune ce commit n-a putut aplica:

```text
CONFLICT (content): Merge conflict in index.html
error: could not apply 4b0841d... Rename the site
```

Îl rezolvi ca de obicei: repari fișierul, ștergi marcajele, îi dai `git add`. Apoi, în
loc să faci commit, îi spui rebase-ului să continue:

```bash
git rebase --continue
```

Rebase-ul face commit-ul, cu mesajul lui vechi, și trece la următorul. Când nu mai e
niciunul, a terminat. `git rebase --abort` pune totul înapoi cum era înainte de rebase,
ca `git merge --abort`.

### Părțile sunt invers

În timpul unui rebase, baza vine prima: Git stă pe `main` și îi adaugă commit-ul tău.
Așa că în marcaje `HEAD` e partea lui **main**, iar cealaltă parte e commit-ul tău. La
fel e și la `git checkout --ours` (versiunea din main) și la `--theirs` (versiunea din
commit-ul tău). La început îi încurcă pe toți: citește marcajele, nu cuvintele.

---

## Misiune: Titlul tău deasupra

Mută branch-ul tău `title` deasupra lui `main` și păstrează-ți titlul,
`CyberStars Academy`.

**Rezultat așteptat**

Rebase-ul e terminat, commit-ul tău stă deasupra celui al lui Diego, iar `index.html`
din el are `<h1>CyberStars Academy</h1>`, fără marcaje de conflict.
