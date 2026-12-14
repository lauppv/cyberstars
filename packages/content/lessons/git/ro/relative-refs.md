```message
Sofia: Reparația mea pentru greșeala de scriere era acum câteva commit-uri, cred că al patrulea înainte de cel mai nou. Îl poți deschide fără să-i cauți id-ul?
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
72fba96 Add kim to the scores
```

Orice comandă care primește un commit primește și numele astea: `git show HEAD~2`,
`git log HEAD~5`, `git diff HEAD~3 HEAD`.

---

## Misiune: Patru înapoi

Deschide commit-ul care e cu patru înaintea celui mai nou, după locul lui în istoric,
nu după id, ca să-i vezi autorul și ce a schimbat.

**Rezultat așteptat**

`git show` deschide reparația Sofiei pentru greșeala de scriere, cu autorul ei.
