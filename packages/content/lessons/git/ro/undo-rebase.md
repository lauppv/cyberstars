```message
Oliver: Ai făcut azi-dimineață rebase la search pe main? Hotărâserăm să lăsăm branch-ul ăla unde era, Lukas îl testează așa cum era. Poți să-l pui înapoi exact ca înainte?
```

Un rebase le dă commit-urilor tale id-uri noi, iar cele vechi par să fi dispărut. Nu au
dispărut: Git le păstrează o vreme și ține minte unde era branch-ul înainte.

Imediat după un rebase (sau un reset, sau un merge), numele **ORIG_HEAD** arată spre
commit-ul pe care era HEAD înainte. „Orig” vine de la original. Așa că cea mai rapidă
anulare e:

```bash
git reset --hard ORIG_HEAD
```

Branch-ul tău sare înapoi unde era, cu commit-urile vechi și id-urile lor vechi.

Atenție: ORIG_HEAD se schimbă la următorul rebase, reset sau merge. Pentru mutări mai
vechi, Git ține un jurnal cu fiecare loc în care a fost HEAD, **reflog**-ul. Îl cunoști
cum trebuie peste câteva lecții, dar iată o privire, în repo-ul de exerciții din locul de
joacă, unde tocmai ți-ai mutat cu rebase branch-ul `lists` pe `main`:

```bash
git reflog -4
```

```playground
rebased
```

```text
cf445ad HEAD@{0}: rebase (finish): returning to refs/heads/lists
cf445ad HEAD@{1}: rebase (pick): Add a lesson about lists
195d7f2 HEAD@{2}: rebase (start): checkout main
4917e06 HEAD@{3}: checkout: moving from main to lists
```

Citește-l de jos în sus: ai trecut pe `lists`, rebase-ul a început, ți-a făcut din nou
commit-ul și a terminat. `HEAD@{2}` înseamnă „unde era HEAD acum două mutări”. Rândul de
imediat sub `rebase (start)`, `4917e06`, e locul în care erai înainte să înceapă
rebase-ul. În locul de joacă, `git reset --hard ORIG_HEAD` răspunde
`HEAD is now at 4917e06 Add a lesson about lists`: commit-ul vechi s-a întors.

Ca orice `reset --hard`, asta aruncă schimbările pe care nu le-ai pus în commit, așa că
verifică întâi `git status`.

---

## Misiune: Înapoi cum era

Pune branch-ul `search` înapoi exact cum era înainte de rebase.

**Rezultat așteptat**

`search` are cele două commit-uri originale deasupra lui `Add a footer`, cu id-urile
lor originale.
