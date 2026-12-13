```message
Lukas: Iar e zi de lansare! Am dat push la notele de lansare. Pagina ta cu statistici e în commit pe main-ul tău, nu? Trimite-o deasupra notelor mele, fără commit de merge, și pune versiunii tag-ul v2.0. Adnotat, cu orice mesaj. Tag-urile nu ajung singure pe server, dă push și la el.
Lukas: Apoi puțină curățenie: branch-ul tău stats-draft de pe server nu mai e necesar, munca lui e în pagina cu statistici. Iar eu am șters old-test de pe server; lista ta de branch-uri ar trebui să-l uite.
```

Acum poți lucra cu o echipă printr-un server. Iată tot fluxul de până acum:

| Comandă                             | Ce face                                             |
| ----------------------------------- | --------------------------------------------------- |
| `git clone <address>`               | copia ta a repository-ului de pe server             |
| `git remote -v`                     | serverele cu care vorbește copia ta                 |
| `git fetch`                         | descarcă ce e nou, nu schimbă nimic din ce e al tău |
| `git pull`                          | fetch, apoi merge în branch-ul tău                  |
| `git pull --rebase`                 | fetch, apoi commit-urile tale deasupra              |
| `git push`                          | îți trimite commit-urile                            |
| `git push -u origin <branch>`       | trimite un branch nou și îl urmează                 |
| `git push origin --delete <branch>` | șterge un branch de pe server                       |
| `git fetch --prune`                 | uită branch-urile pe care serverul le-a șters       |

Un singur lucru nou pentru sarcina de azi: tag-urile. `git push` trimite doar
branch-uri, niciodată tag-uri. Ca să trimiți un tag, dă-i push după nume:

```bash
git push origin v2.3
```

Ritmul unei zile de lucru: pull, lucrezi, commit, din nou pull, push.

---

## Misiune: Ziua lansării

1. Adu notele de lansare ale lui Lukas, cu commit-ul tău `Add the stats page`
   deasupra lor și fără commit de merge, și trimite totul pe server.
2. Pune pe commit-ul ăsta un tag adnotat `v2.0` și trimite și tag-ul pe server.
3. Șterge `stats-draft`, de pe server și de pe calculatorul tău.
4. Fă ca branch-urile tale remote-tracking să fie la fel cu cele de pe server.

**Rezultat așteptat**

`main` de pe server se termină cu commit-ul lui Lukas și apoi cu al tău, fără commit de
merge, iar serverul are tag-ul `v2.0` pe commit-ul tău. `stats-draft` nu mai e nicăieri,
iar `git branch -r` arată doar `origin/main` (și `origin/HEAD`).
