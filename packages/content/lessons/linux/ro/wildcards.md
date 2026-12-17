Nimeni nu scrie o sută de nume de fișiere. Un **wildcard** este un model pe care
shell-ul îl transformă în toate numele care i se potrivesc și merge cu orice comandă.

| Model   | Se potrivește cu                                                                                 |
| ------- | ------------------------------------------------------------------------------------------------ |
| `*`     | orice text, chiar și nimic: `*.log` înseamnă toate numele care se termină în `.log`              |
| `?`     | exact un caracter: `photo-?.jpg` se potrivește cu `photo-1.jpg`, nu cu `photo-10.jpg`            |
| `[abc]` | unul dintre acele caractere: `report-[12].txt` se potrivește cu `report-1.txt` și `report-2.txt` |

Shell-ul înlocuiește modelul **înainte** ca o comandă să ruleze. Așa că `rm *.tmp` ajunge
la `rm` ca `rm a.tmp b.tmp c.tmp`, iar `rm` nu vede niciodată `*`-ul. `echo` îți arată ce
devine un model, ceea ce e un mod bun de a-l verifica înainte să-l folosești cu `rm` sau
`mv`:

Încearcă în folderul de exercițiu de mai jos. Scrie întâi `ls` ca să vezi ce e acolo:

```playground
patterns
```

```bash
echo *.jpg
```

```text
beach.jpg mountains.jpg sunset.jpg
```

Cele trei nume care se termină în `.jpg`, pe o linie, pentru că `echo` le-a primit ca
trei cuvinte. `.secret.jpg` lipsește: e ascuns. Încearcă și `echo report-[12].txt` și
`echo report-?.txt`, și compară.

Câteva detalii:

- `*` nu se potrivește cu numele ascunse: `*` singur înseamnă toate numele, mai puțin cele
  care încep cu punct.
- Un model care nu se potrivește cu nimic rămâne cum e: `ls *.xyz` cere un fișier numit
  `*.xyz` și spune că nu există.
- Între ghilimele, un model e doar text: `ls "*.jpg"` caută exact acel nume.

Încearcă `echo *.xyz` și `ls "*.jpg"` în folderul de exercițiu: primul afișează `*.xyz`,
al doilea spune `ls: cannot access '*.jpg': No such file or directory`.

---

## Misiune: Înainte de curățenie

Jobul de vineri al Halvenor își lasă rezultatele în `halvenor/tmp/lantern-out`:
extrase de cont ale conturilor liniștite, amestecate cu loguri și notițe. Un job de
curățenie golește acel folder în fiecare oră.

Scoate de acolo toate extrasele (fișierele CSV), în `.cache-sync/proof/statements`, cu o
singură comandă. Lasă logurile și notițele unde sunt.

**Rezultat așteptat**

Toate fișierele CSV sunt în `.cache-sync/proof/statements` și niciunul nu a rămas în
`lantern-out`, care are încă logurile și notițele. O singură comandă le-a mutat.
