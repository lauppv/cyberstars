```message
Camille: file4 al meu e gata. Te ocupi tu de tot? Branch separat, add-file4, un commit "Add file4", apoi în main.
Diego: Iar branch-ul meu edit-file1 are file5 și un rând nou în file1. Trei commit-uri, dar e o singură treabă: adu-l în main ca un singur commit, "Add file5 and change file1". Atenție, Maya a schimbat azi-dimineață file1 pe main. Vrem să fim amândoi în el: "one, by Maya and Diego".
Lukas: Și după ce intră tot, fă curat printre branch-uri și pune tag-ul v1.1 pe main.
```

Acum știi cum lucrează o echipă cu branch-uri. Iată tot fluxul într-un singur tabel:

| Comandă                           | Ce face                                                  |
| --------------------------------- | -------------------------------------------------------- |
| `git branch <name>`               | face un branch unde ești                                 |
| `git switch <name>`               | te mută pe un branch                                     |
| `git switch -c <name>`            | amândouă deodată                                         |
| `git merge <name>`                | aduce un branch în cel pe care ești                      |
| `git merge --abort`               | renunță la un merge                                      |
| `git merge --squash <name>`       | pune munca unui branch în staging ca o singură schimbare |
| `git branch -d <name>`            | șterge un branch unit                                    |
| `git log --graph --oneline --all` | desenează fiecare branch                                 |
| `git tag -a <name> -m "..."`      | numește o versiune                                       |

Ritmul: un branch pentru fiecare bucată de muncă, commit-uri pe el, un merge când e gata,
apoi ștergi branch-ul.

---

## Misiune: Două branch-uri intră

Fă tot ce au cerut Camille, Diego și Lukas, într-o ordine care merge.

**Rezultat așteptat**

`main` are commit-ul `Add file4`, apoi `Add file5 and change file1` ca un singur commit, cu tag-ul `v1.1`; `file1` scrie `one, by Maya and Diego`, și a rămas doar `main`.
