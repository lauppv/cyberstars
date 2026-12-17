```message
Lukas: Și ce va schimba următorul deploy? Ce fișiere, și ce se întâmplă exact cu file2? Site-ul live rulează tot commit-ul meu cu adresa de deploy.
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
 note1 | 2 +-
 note4 | 1 +
 2 files changed, 2 insertions(+), 1 deletion(-)
```

Numărul de după fiecare fișier spune câte dintre rândurile lui s-au schimbat, iar
semnele `+` și `-` arată câte dintre ele au fost adăugate și câte șterse:
`note1 | 2 +-` înseamnă un rând adăugat și unul șters, iar `note4 | 1 +` un rând
adăugat, pentru că `note4` e nou. Ultimul rând adună totul.

Adaugă o cale ca să compari doar anumite fișiere: `git diff HEAD~3 HEAD -- note1`.

---

## Misiune: Ce schimbă deploy-ul

Între commit-ul live și cel mai nou, afișează numele fișierelor care s-au schimbat. Apoi arată doar schimbarea lui `file2` între aceleași două commit-uri.

**Rezultat așteptat**

Numele fișierelor pe care le schimbă următorul deploy, câte unul pe rând, apoi doar schimbarea lui `file2`.
