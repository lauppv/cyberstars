```message
Diego: Scrii git log --oneline --graph --all de douăzeci de ori pe zi, te-am văzut. Fă-ți un alias, ca noi toți. Al meu e git lg.
```

Un **alias** e un nume scurt pentru o comandă git pe care o folosești des. E o setare
ca oricare alta, sub `alias.`:

```bash
git config --global alias.st status
```

Acum `git st` rulează `git status`. Un alias poate avea și opțiuni; pune-l între
ghilimele când are spații:

```bash
git config --global alias.last "log -1 --stat"
```

Cu `--global` merge în fiecare repository. Câteva alias-uri pe care le folosesc mulți:

| Alias         | Rulează                |
| ------------- | ---------------------- |
| `git st`      | `git status`           |
| `git co`      | `git checkout`         |
| `git last`    | `git log -1 --stat`    |
| `git unstage` | `git restore --staged` |

`git config --global --get-regexp alias` îți arată alias-urile tale.

---

## Misiune: git lg

Fă un alias global `lg` pentru `log --oneline --graph --all` și folosește-l.

**Rezultat așteptat**

`git lg` arată istoricul fiecărui branch ca un graf, câte un rând pe commit.
