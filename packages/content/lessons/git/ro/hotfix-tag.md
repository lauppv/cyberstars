```message
Lukas: Reparația arată bine. Lanseaz-o ca 2.1.1: VERSION, tag-ul, serverul. Totul din ~/hotfix, te rog.
```

Lansarea unei versiuni de reparații e recapitularea părții despre versiuni, făcută în
worktree:

1. `VERSION` crește la `2.1.1`, într-un commit al lui;
2. un tag adnotat `v2.1.1` pe el;
3. push pentru branch și pentru tag.

Ține minte că un worktree împarte repository-ul: tag-ul pe care îl faci în `~/hotfix` e
și în `~/cyberstars`, iar `origin` e același server. `git push` în `~/hotfix` trimite
`release-2.1`, branch-ul pe care e folderul ăla.

---

## Misiune: Versiunea 2.1.1

În `~/hotfix`, pune `VERSION` la `2.1.1` și fă commit cu mesajul
`Set the version to 2.1.1`. Pune-i tag-ul `v2.1.1`, adnotat, cu mesajul
`Release 2.1.1`, și dă push la `release-2.1` și la tag.

**Rezultat așteptat**

`release-2.1` de pe server se termină cu reparația ta și apoi cu commit-ul tău de
versiune, cu tag-ul adnotat `v2.1.1` pe el.
