Pe o mașină pe care nu o cunoști, primul lucru pe care îl scrie oricine este o privire
în jur. **ls** (list) arată ce conține un folder.

Fără argument, `ls` listează folderul în care te afli:

```bash
ls
```

```text
notes.txt
photos
report.pdf
```

Dă-i un folder și îl listează pe acela, fără să te ducă acolo:

```bash
ls photos
```

```text
beach.jpg
mountains.jpg
```

Poți numi mai multe foldere deodată: `ls photos videos` le listează pe fiecare sub
numele lui.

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
