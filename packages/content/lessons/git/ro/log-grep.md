```message
Camille: Pentru notele lunare: una dintre reparații a fost pentru o greșeală de scriere (typo). Ce a schimbat exact commit-ul ăla? Am nevoie de rândul dinainte și de cel de după.
```

`--grep` filtrează după **mesaj**: păstrează commit-urile al căror mesaj conține textul
pe care îl dai. Numele vine de la `grep`, comanda din Linux care caută în text.

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git log --oneline --grep=lists
```

```text
14fb2b9 Add lists/list2
241de17 Add lists/list1
```

Și aici contează literele mari: `--grep=fix` nu găsește nimic acolo, pentru că
reparațiile lui sunt scrise `Fix note3` și `Fix note1`. Adaugă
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

## Misiune: Reparația de typo

Găsește commit-ul al cărui mesaj vorbește despre un typo și arată ce a schimbat.

**Rezultat așteptat**

Git a arătat schimbarea acelui commit: rândul scos și rândul pus în loc.
