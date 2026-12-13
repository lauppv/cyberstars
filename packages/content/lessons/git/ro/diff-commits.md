```message
Lukas: Și ce fișiere o să schimbe următorul deploy? Doar numele, ca să știu ce să verific.
```

`git diff` compară și două commit-uri: schimbările pe care le arată sunt ce trebuie
făcut ca să ajungi de la primul la al doilea.

```bash
git diff HEAD~3 HEAD
```

La o schimbare mare, rândurile sunt prea multe ca să le citești. Două opțiuni le
rezumă:

| Opțiune       | Arată                                                        |
| ------------- | ------------------------------------------------------------ |
| `--stat`      | fiecare fișier, cu câte rânduri a câștigat și câte a pierdut |
| `--name-only` | doar numele fișierelor care s-au schimbat                    |

```bash
git diff --stat HEAD~2 HEAD
```

```text
 README.md  | 2 ++
 index.html | 2 +-
 style.css  | 4 ++++
 3 files changed, 7 insertions(+), 1 deletion(-)
```

Adaugă o cale ca să compari doar unele fișiere: `git diff HEAD~3 HEAD -- style.css`.

---

## Misiune: Ce o să schimbe deploy-ul

Afișează doar numele fișierelor care s-au schimbat între `Add the deploy script` și
cel mai nou commit.

**Rezultat așteptat**

Numele fișierelor pe care le schimbă următorul deploy, fiecare pe un rând.
