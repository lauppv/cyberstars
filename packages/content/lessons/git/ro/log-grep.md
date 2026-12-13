```message
Camille: Pentru notițele lunare am nevoie de fiecare reparație pe care am făcut-o. Poți găsi commit-urile al căror mesaj conține Fix?
```

`--grep` filtrează după **mesaj**: păstrează commit-urile al căror mesaj conține
textul pe care i-l dai.

```bash
git log --oneline --grep=footer
```

Literele mari și mici contează: `--grep=fix` nu găsește `Fix the footer`. Adaugă
`-i` ca să nu mai conteze:

```bash
git log --oneline -i --grep=fix
```

Mesajele bune fac asta posibil: când fiecare reparație de bug începe cu `Fix`, un
singur `--grep` le arată pe toate. Încă un motiv să scrii mesaje clare.

`--author`, `--since` și `--grep` se combină: trebuie să se potrivească toate.

---

## Misiune: Toate reparațiile

Afișează commit-urile al căror mesaj conține `Fix`, fiecare pe un rând.

**Rezultat așteptat**

Fiecare commit cu `Fix` în mesaj, cel mai nou primul, fiecare pe un rând.
