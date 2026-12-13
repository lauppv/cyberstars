Să schimbi același cuvânt în o mie de linii de mână nu e o opțiune. **sed** (stream
editor) schimbă textul pe măsură ce trece prin el, linie cu linie.

Cea mai folosită comandă a lui e `s` (substitute): `s/vechi/nou/`.

```bash
sed 's/cat/dog/' pets.txt
```

Asta înlocuiește primul `cat` de pe fiecare linie cu `dog` și afișează rezultatul.
Fișierul în sine rămâne cum era.

| Scris           | Face                                                     |
| --------------- | -------------------------------------------------------- |
| `s/vechi/nou/g` | înlocuiește fiecare potrivire de pe linie, nu doar prima |
| `s/vechi/nou/I` | nu ține cont de literele mari și mici                    |
| `-n '5,10p'`    | afișează doar liniile de la 5 la 10                      |
| `'/draft/d'`    | șterge liniile care conțin `draft`                       |
| `-i`            | schimbă fișierul însuși, pe loc: atenție                 |

Partea `vechi` e un model, ca al lui `grep -E`, cu mai puține semne. Încă un semn e util
aici: `[^,]` înseamnă orice caracter care **nu** e virgulă, așa că `[^,]*` e un șir de
caractere până la următoarea virgulă.

```bash
sed 's/[^,]*,/X,/' people.csv
```

înlocuiește prima coloană a fiecărei linii cu `X`.

---

## Misiune: Sigur de trimis

Înainte ca lista victimelor să ajungă la un jurnalist, nimeni n-ar trebui să poată citi
din ea adresele de email ale clienților. Fă `~/.cache-sync/proof/victims-safe.csv` din
`data/exports/victims.csv`, cu partea dinaintea `@` din fiecare email înlocuită cu `***`.
Restul rămâne cum era: `ana.pop@mail.example` devine `***@mail.example`.

**Rezultat așteptat**

`.cache-sync/proof/victims-safe.csv` e lista victimelor cu `***` înaintea `@`-ului din
fiecare email, făcută de `sed` din listă, fără nicio altă schimbare.
