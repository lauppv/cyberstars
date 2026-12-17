```message
Diego: Scrii comanda aia lungă de log de douăzeci de ori pe zi, te-am văzut: cea care desenează toate branch-urile, un rând pe commit. Fă-o din două litere, ca noi toți. A mea e git lg.
```

Un **alias** e un nume scurt pe care îl dai unei comenzi Git pe care o folosești des, ca
o poreclă. E o setare ca oricare alta, sub `alias.`:

```bash
git config --global alias.st status
```

Acum `git st` rulează `git status`. Un alias poate avea și opțiuni. Pune-l între
ghilimele când are spații:

```bash
git config --global alias.last "log -1 --stat"
```

Acum `git last` arată cel mai nou commit al tău, cu fișierele lui. Încearcă-le pe
amândouă în locul de joacă; în repo-ul lui de exerciții, cel mai nou commit e al lui
Oliver:

```playground
practice
```

```text
commit 017afad00a318ce8e2b54bf933d391fbc3753202
Author: Oliver Bennett <oliver@example.com>
Date:   Thu Feb 5 15:45:00 2026 +0000

    Add a lesson about loops

 lessons/loops.md | 3 +++
 1 file changed, 3 insertions(+)
```

Cu `--global`, un alias merge în fiecare repository. Iată câteva pe care le folosesc mulți:

| Alias         | Rulează                |
| ------------- | ---------------------- |
| `git st`      | `git status`           |
| `git co`      | `git checkout`         |
| `git last`    | `git log -1 --stat`    |
| `git unstage` | `git restore --staged` |

`git config --global --get-regexp alias` le arată pe ale tale.

---

## Misiune: git lg

Fă un alias global `lg` pentru comanda de log la care se gândește Diego și folosește-l.

**Rezultat așteptat**

`git lg` arată istoricul tuturor branch-urilor ca un grafic cu un rând pe commit.
