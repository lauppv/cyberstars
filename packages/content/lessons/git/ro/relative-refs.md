```message
Sofia: Reparația mea de typo a fost acum câteva commit-uri, nu mai știu câte. Poți s-o deschizi fără să copiezi id-ul? Vreau să văd cine a făcut-o și ce a schimbat.
```

Ai cunoscut `HEAD~1` în lecția despre `git show`: commit-ul de dinaintea celui pe care
ești. Numărul poate fi cât de mare vrei:

| Nume     | Commit-ul                                 |
| -------- | ----------------------------------------- |
| `HEAD`   | cel pe care ești                          |
| `HEAD~1` | cu unul înainte                           |
| `HEAD~3` | cu trei înainte                           |
| `main~2` | cu două înainte de cel mai nou din `main` |

Ultimul rând arată că merge și cu numele unui branch: `main~2` e cu două commit-uri
înainte de cel mai nou commit din `main`.

Există și un al doilea fel de a merge înapoi, cu `^`: `HEAD^` e același lucru cu
`HEAD~1`, iar `HEAD^^` același lucru cu `HEAD~2`. Cele două diferă doar la un commit cu
doi părinți, pe care îl cunoști la branch-uri. Deocamdată, `~` cu un număr e cel mai
clar.

Încearcă-le în locul de joacă, pe repo-ul de exerciții. `git log --oneline -1 HEAD~3`
arată singurul commit aflat cu trei înainte de HEAD:

```playground
history
```

```text
241de17 Add lists/list1
```

Orice comandă care primește un commit primește și numele astea: `git show HEAD~2`,
`git log HEAD~5`, `git diff HEAD~3 HEAD`.

---

## Misiune: Numără înapoi

Deschide reparația de typo a Sofiei după locul ei numărat de la cel mai nou commit, nu după id, ca să vezi autorul și ce a schimbat.

**Rezultat așteptat**

`git show` deschide reparația de typo a Sofiei, cu autorul ei.
