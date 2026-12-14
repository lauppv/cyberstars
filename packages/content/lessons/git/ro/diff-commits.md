```message
Lukas: Și ce fișiere o să schimbe următorul deploy? Doar numele, ca să știu ce să verific.
```

`git diff` poate compara și două commit-uri. Arată ce s-a schimbat pe drumul de la
primul la al doilea. Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git diff HEAD~3 HEAD
```

La o schimbare mare sunt prea multe rânduri de citit. Două opțiuni dau în schimb un
rezumat scurt:

| Opțiune       | Arată                                                   |
| ------------- | ------------------------------------------------------- |
| `--stat`      | fiecare fișier, cu câte rânduri a câștigat și a pierdut |
| `--name-only` | doar numele fișierelor care s-au schimbat               |

```bash
git diff --stat HEAD~2 HEAD
```

```text
 README.md | 2 +-
 home.html | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
```

Numărul de după fiecare fișier spune câte dintre rândurile lui s-au schimbat, iar
semnele `+` și `-` arată câte dintre ele au fost adăugate și câte șterse:
`home.html | 2 +-` înseamnă un rând adăugat și unul șters. Fiecare dintre cele două
commit-uri a schimbat un rând. Ultimul rând adună totul.

Adaugă o cale ca să compari doar anumite fișiere: `git diff HEAD~3 HEAD -- README.md`.

---

## Misiune: Ce o să schimbe deploy-ul

Afișează doar numele fișierelor care s-au schimbat între `Add the deploy script` și
cel mai nou commit.

**Rezultat așteptat**

Numele fișierelor pe care le schimbă următorul deploy, fiecare pe un rând.
