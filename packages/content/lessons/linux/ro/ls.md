Pe o mașină pe care nu o cunoști, primul lucru pe care îl scrie oricine este o privire
în jur. **ls** (list) arată ce conține un folder.

Fără argument, `ls` listează folderul în care te afli. Mai jos ai un folder de
exercițiu, doar pentru încercări: pornește-l, scrie `ls` și apasă Enter.

```playground
list
```

```bash
ls
```

```text
notes.txt
photos
report.pdf
videos
```

Patru nume, câte unul pe linie: ce conține folderul. `ls` doar s-a uitat: nu s-a schimbat
nimic și ești tot în același loc.

Dă-i un folder și îl listează pe acela, fără să te ducă acolo:

```playground
list-folder
```

```bash
ls photos
```

```text
beach.jpg
mountains.jpg
```

Acestea sunt cele două poze din `photos`. Scrie `pwd` după aceea: ești tot în `practice`,
nu în `photos`.

Poți numi mai multe foldere deodată. Încearcă `ls photos videos` în același folder de
exercițiu:

```text
photos:
beach.jpg
mountains.jpg

videos:
trip.mp4
```

Fiecare folder primește titlul lui, numele urmat de două puncte, cu fișierele dedesubt.

`ls` pune numele în ordine, literele mari înaintea celor mici. Aici terminalul afișează
câte un nume pe linie; pe calculatorul tău, `ls` le pune unul lângă altul, pe coloane,
dar numele sunt aceleași.

Un nume cu un punct și o terminație, ca `notes.txt`, este de obicei un fișier; un nume
fără așa ceva este adesea un folder. E doar un obicei, nu o regulă. Lecția următoare
arată cum afli sigur.

---

## Misiune: O primă privire

Stai în folderul principal al Halvenor. Fără să ieși din el, vezi ce se află aici și ce
conține folderul în care banca își ține logurile (jurnalele).

**Rezultat așteptat**

Pe ecran sunt numele a ce conține acest folder, și la fel fișierele de log. Ești tot în
același folder.
