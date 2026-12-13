```message
Diego: Scrii git log --oneline --graph --all de douăzeci de ori pe zi, te-am văzut. Fă-ți un alias, ca noi toți. Al meu e git lg.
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

Acum `git last` arată cel mai nou commit al tău, cu fișierele lui. Cu `--global`, un
alias merge în fiecare repository. Iată câteva pe care le folosesc mulți:

| Alias         | Rulează                |
| ------------- | ---------------------- |
| `git st`      | `git status`           |
| `git co`      | `git checkout`         |
| `git last`    | `git log -1 --stat`    |
| `git unstage` | `git restore --staged` |

`git config --global --get-regexp alias` le arată pe ale tale.

---

## Misiune: git lg

Fă un alias global `lg` pentru `log --oneline --graph --all` și folosește-l.

**Rezultat așteptat**

`git lg` arată istoricul fiecărui branch ca un graf, câte un rând pe commit.
