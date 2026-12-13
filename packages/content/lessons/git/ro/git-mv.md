```message
Sofia: Vin mai multe lecții, și nu doar de Python. Poți muta lessons/print.md într-un folder separat, lessons/python? Și fă-i commit, ca toată lumea să primească noua structură.
```

Pentru Git, să muți sau să redenumești un fișier înseamnă un fișier șters dintr-un
loc și același fișier adăugat în altul. **git mv** le face pe amândouă deodată și le
pune în staging:

```bash
mkdir -p docs
git mv notes.md docs/notes.md
```

`git mv` nu face foldere, așa că `mkdir -p` îl face mai întâi pe cel nou. Apoi
`git status` arată o singură redenumire, gata de commit:

```text
Changes to be committed:
        renamed:    notes.md -> docs/notes.md
```

Poți muta fișierul și în alt fel, cu `mv` sau dintr-un manager de fișiere, și apoi
să dai `git add` și pe calea veche, și pe cea nouă (sau `git add -A`). Git vede că
conținutul e același și o numește tot redenumire. `git mv` e doar drumul scurt.

Când redenumești prin Git, nu pe lângă el, istoricul rămâne ușor de citit: `git log`
poate urmări fișierul și după redenumire, cum o să vezi în partea următoare.

---

## Misiune: Un folder pentru Python

Mută `lessons/print.md` în `lessons/python/print.md` și fă commit la mutare.

**Rezultat așteptat**

Cel mai nou commit redenumește `lessons/print.md` în `lessons/python/print.md` și nu
mai e nimic de pus în commit.
