```message
Oliver: Dimineață proastă. Commit-ul meu "Change the leaderboard format" a scos-o pe grace din clasament și e deja împărțit cu echipa, așa că te rog anulează-l pe calea sigură.
Maya: Și uită-te în folderul tău înainte: ai pus din greșeală în staging un secrets.txt, iar README.md are două greșeli de scriere.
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

1. Scoate `secrets.txt` din următorul commit și păstrează fișierul.
2. Anulează greșelile de scriere din `README.md`.
3. Anulează commit-ul lui Oliver, `Change the leaderboard format`, care e deja la echipă.

**Rezultat așteptat**

Un commit nou care îl anulează pe al lui Oliver, așa că grace e din nou în clasament;
`secrets.txt` e tot în folderul tău, dar n-a intrat niciodată într-un commit;
`README.md` e ca în ultimul commit.
