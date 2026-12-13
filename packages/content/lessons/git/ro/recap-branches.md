```message
Camille: Stilul meu întunecat e gata, e dark.css. Te ocupi tu de tot? Branch separat, dark-mode, un commit "Add dark mode", apoi în main.
Diego: Iar branch-ul meu toggle are butonul care îl pornește. Trei commit-uri, dar e un singur feature: adu-l în main ca un singur commit, "Add the dark mode toggle". Atenție, Maya a schimbat azi-dimineață rândul de chiar deasupra butonului meu. Le vrem pe amândouă.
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

## Misiune: Dark mode

1. Fă commit la `dark.css` cu mesajul `Add dark mode`, pe un branch nou `dark-mode`.
2. Adu-l în `main`.
3. Adu `toggle`, branch-ul lui Diego, în `main` ca un singur commit,
   `Add the dark mode toggle`, și păstrează și rândul Mayei, și butonul lui Diego.
4. Șterge `dark-mode` și `toggle`.
5. Pune pe `main` un tag adnotat `v1.1`, cu orice mesaj.

**Rezultat așteptat**

`main` are commit-ul `Add dark mode`, apoi `Add the dark mode toggle` ca un singur
commit, cu tag-ul `v1.1`; pagina spune `for free` și are butonul, iar singurul branch
rămas e `main`.
