```message
Camille: Pentru notițele lunare am nevoie de fiecare reparație pe care am făcut-o. Poți găsi commit-urile al căror mesaj conține Fix?
```

`--grep` filtrează după **mesaj**: păstrează commit-urile al căror mesaj conține textul
pe care îl dai. Numele vine de la `grep`, comanda din Linux care caută în text.

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git log --oneline --grep=lesson
```

```text
36b2078 Add a lesson about lists
017afad Add a lesson about loops
```

Și aici contează literele mari: `--grep=fix` nu găsește nimic acolo, pentru că
reparațiile lui sunt scrise `Fix the heading colour` și `Fix the hello line`. Adaugă
`-i` ca să nu mai conteze. `i` vine de la „ignore case”, adică „nu ține cont dacă literele
sunt mari sau mici”:

```bash
git log --oneline -i --grep=fix
```

Aici se văd roadele mesajelor bune. Când fiecare reparație începe cu `Fix`, un singur
`--grep` le găsește pe toate. Încă un motiv să scrii mesaje clare.

Filtrele merg și împreună: `--author`, `--since` și `--grep` într-o singură comandă
păstrează doar commit-urile care se potrivesc cu toate.

---

## Misiune: Toate reparațiile

Afișează commit-urile al căror mesaj conține `Fix`, fiecare pe un rând.

**Rezultat așteptat**

Fiecare commit cu `Fix` în mesaj, cel mai nou primul, fiecare pe un rând.
