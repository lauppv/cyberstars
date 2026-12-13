```message
Sofia: Reparația mea pentru greșeala de scriere era acum câteva commit-uri, cred că al patrulea înainte de cel mai nou. Îl poți deschide fără să-i cauți id-ul?
```

L-ai cunoscut pe `HEAD~1`, commit-ul dinaintea celui pe care ești. Numărul numără
înapoi cât de departe vrei:

| Nume     | Commit-ul                                  |
| -------- | ------------------------------------------ |
| `HEAD`   | cel pe care ești                           |
| `HEAD~1` | unul înapoi                                |
| `HEAD~3` | trei înapoi                                |
| `main~2` | două înapoi de la cel mai nou de pe `main` |

`^` e un alt fel de a face un pas înapoi: `HEAD^` e `HEAD~1`, iar `HEAD^^` e `HEAD~2`.
La un commit de merge diferă (un merge are doi părinți și `^2` îl alege pe al
doilea), cum o să vezi la branch-uri. Deocamdată, `~` cu un număr e cel mai clar.

Orice comandă care primește un commit primește și numele astea: `git show HEAD~2`,
`git log HEAD~5`, `git diff HEAD~3 HEAD`.

---

## Misiune: Patru înapoi

Deschide commit-ul care e cu patru înaintea celui mai nou, după locul lui în istoric,
nu după id, ca să-i vezi autorul și ce a schimbat.

**Rezultat așteptat**

`git show` deschide reparația Sofiei pentru greșeala de scriere, cu autorul ei.
