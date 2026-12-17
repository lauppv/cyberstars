Rareori știi ce fișier conține ce cauți. Așa că cauți într-un folder întreg și în
fiecare folder din el.

`-r` (recursive) îl face pe `grep` să treacă printr-un folder și tot ce e sub el. Fiecare
potrivire vine cu fișierul în care a fost găsită:

Încearcă în folderul de exercițiu de mai jos:

```playground
search
```

```bash
grep -r TODO projects
```

```text
projects/blog/build.sh:# TODO: add the images
projects/shop/cart.js:// TODO: check the total
```

Două fișiere de sub `projects`, fiecare cu calea lui în fața liniei. Încearcă opțiunile
de mai jos pe el: `grep -rl TODO projects` afișează doar cele două căi, iar
`grep -ri TODO projects` găsește și `todo:` din `projects/blog/notes.txt`.

Fără un folder numit, `grep -r` caută în folderul în care stai, iar căile pornesc de
acolo.

Două opțiuni merg bine cu el:

| Opțiune            | Face                                                              |
| ------------------ | ----------------------------------------------------------------- |
| `-l`               | afișează doar numele fișierelor care se potrivesc, fiecare o dată |
| `--include='*.sh'` | caută doar în fișierele al căror nume se potrivește cu modelul    |

`-ri` împreună caută în toate folderele și nu ține cont de literele mari: adesea primul
lucru de încercat.

---

## Misiune: Seiful

Adminii țin un seif (vault) de parole, iar undeva printre cele două sute de fișiere ale
Halvenor unul dintre ei a scris parola seifului într-un fișier. Stai în folderul
principal al băncii și caută în tot.

**Rezultat așteptat**

Linia care conține parola seifului e pe ecran, cu calea fișierului în care se află.
