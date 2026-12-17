```message
Oliver: Dimineață proastă. Unul dintre commit-urile mele a tăiat un cuvânt din file3, și e deja împărțit cu toată lumea, deci te rog anulează-l pe calea sigură.
Maya: Și uită-te în folderul tău înainte: ai ceva în staging care nu trebuie să ajungă niciodată în commit, și ai lăsat greșeli de scriere pe undeva.
```

Trei greșeli, și fiecare are nevoie de altă unealtă. Ca s-o alegi pe cea potrivită,
întreabă-te de fiecare dată: **unde e greșeala?**

| Unde e                                   | Unealta                       |
| ---------------------------------------- | ----------------------------- |
| într-un fișier, nu în staging            | `git restore <file>`          |
| în staging                               | `git restore --staged <file>` |
| într-un commit pe care îl au și alții    | `git revert <commit>`         |
| în ultimele tale commit-uri, neîmpărțite | `git reset`                   |

Contează și ordinea: Git nu face revert cât timp folderul tău are schimbări care îi
stau în cale. Așa că fă întâi ordine în folderul tău. `git status` îți spune unde e
fiecare fișier.

`secrets.txt` conține o parolă: nu trebuie să ajungă niciodată într-un commit.
Păstrează fișierul, dar în afara lui Git.

---

## Misiune: Trei greșeli

Găsește și repară toate cele trei probleme, fiecare în felul potrivit locului unde e: commit-ul împărțit al lui Oliver, fișierul pus din greșeală în staging (rămâne pe disc) și greșelile tale de scriere.

**Rezultat așteptat**

`file3` își are cuvântul înapoi într-un commit nou și toate commit-urile vechi sunt încă în istoric; fișierul pus din greșeală e tot în folder, dar n-a ajuns în niciun commit; greșelile tale de scriere au dispărut.
