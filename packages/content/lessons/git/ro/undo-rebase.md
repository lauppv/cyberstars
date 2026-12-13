```message
Oliver: Ai făcut azi-dimineață rebase la search pe main? Hotărâserăm să lăsăm branch-ul ăla unde era, Lukas îl testează așa cum era. Poți să-l pui înapoi exact ca înainte?
```

Un rebase îți dă commit-urilor id-uri noi, iar cele vechi par să fi dispărut. Nu au
dispărut: Git le păstrează și ține minte unde era branch-ul înainte.

Imediat după un rebase (sau un reset, sau un merge), **ORIG_HEAD** numește commit-ul pe
care era HEAD înainte. Așa că cea mai rapidă anulare e:

```bash
git reset --hard ORIG_HEAD
```

Totuși, ORIG_HEAD se schimbă la următoarea comandă de felul ăsta. Reflog-ul le
păstrează pe toate: `search@{1}` e locul unde era branch-ul `search` cu o mutare în
urmă.

```bash
git reflog -4
```

```text
365ed31 HEAD@{0}: rebase (finish): returning to refs/heads/search
365ed31 HEAD@{1}: rebase (pick): Link the search page
82591e8 HEAD@{2}: rebase (pick): Add a search page
c44f2e1 HEAD@{3}: rebase (start): checkout main
```

Rândul de dinaintea lui `rebase (start)`, mai jos, e locul unde erai înainte să
înceapă.

Ca orice `reset --hard`, aruncă schimbările la care nu ai făcut commit, așa că verifică
întâi `git status`.

---

## Misiune: Înapoi cum era

Pune branch-ul `search` înapoi exact cum era înainte de rebase.

**Rezultat așteptat**

`search` are cele două commit-uri originale deasupra lui `Add a footer`, cu id-urile
lor originale.
