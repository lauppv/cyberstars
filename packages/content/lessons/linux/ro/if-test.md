O unealtă care cade când lipsește un fișier e mai rea decât nicio unealtă: se oprește la
jumătate și lasă dezordine. **if** îi permite unui script să verifice întâi și să aleagă
ce face.

```bash
if [ -f notes.txt ]
then
  echo "Found it"
else
  echo "No notes yet"
fi
```

`[ ... ]` este un test, cu un spațiu după `[` și înainte de `]`. Câteva teste:

| Test              | Adevărat când                        |
| ----------------- | ------------------------------------ |
| `[ -e path ]`     | există ceva acolo                    |
| `[ -f path ]`     | e un fișier                          |
| `[ -d path ]`     | e un folder                          |
| `[ -z "$x" ]`     | `$x` e gol                           |
| `[ "$a" = "$b" ]` | cele două texte sunt la fel          |
| `[ ! -d path ]`   | `!` întoarce orice test: nu e folder |

`else` e opțional, iar `fi` (if scris invers) închide blocul.

Orice comandă se termină cu un **cod de ieșire** (exit status): `0` înseamnă că a mers,
orice alt număr că a eșuat. Shell-ul îl ține pe ultimul în `$?`. Un script își pune
propriul cod cu **exit**: `exit 1` oprește scriptul imediat și spune că a eșuat, `exit 0`
spune că a mers. Alte unelte, și comanda următoare de pe linie, citesc acel cod.

---

## Misiune: Eșuează cinstit

Scrie `.cache-sync/tools/check.sh`. Primind un folder ca prim argument:

- dacă nu e un folder, scriptul afișează `No such folder: ` urmat de ce a primit și se
  termină cu un cod de eșec (1);
- dacă e un folder, îl listează și se termină cu succes.

**Rezultat așteptat**

Primind un folder, scriptul îl listează și se termină cu codul 0. Primind orice altceva,
afișează `No such folder: <ce a primit>` și se termină cu codul 1.
