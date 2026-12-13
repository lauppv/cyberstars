Un folder cu multe fișiere e greu de trimis, de copiat sau de păstrat. **tar** împachetează
fișiere și foldere într-un singur fișier, o **arhivă**, păstrându-le numele, folderele și
permisiunile.

```bash
tar -cf photos.tar photos
```

Literele de după `-` spun ce să facă:

| Literă   | Înseamnă                                               |
| -------- | ------------------------------------------------------ |
| `c`      | creează (**c**reate) o arhivă                          |
| `f nume` | numele fișierului (**f**ile) arhivei, imediat după `f` |
| `v`      | **v**erbose: afișează fiecare nume pe măsură ce intră  |
| `t`      | listează ce conține o arhivă, în loc să creeze una     |

Numele intră în arhivă cum le-ai scris. `tar -cf a.tar photos` păstrează `photos/beach.jpg`;
`tar -cf a.tar ~/photos` păstrează calea mai lungă. Ca să împachetezi un folder din altă
parte și să păstrezi totuși numele scurte, `-C dir` îl face pe `tar` să lucreze întâi din
interiorul lui `dir`:

```bash
tar -cf ~/backup/photos.tar -C ~/pictures photos
```

`tar -tf photos.tar` listează arhiva, fără să despacheteze nimic.

---

## Misiune: Un singur fișier

Dovezile sunt împrăștiate prin `.cache-sync/proof`. Împachetează tot folderul în
`~/.cache-sync/out/proof.tar`, cu nume care încep de la `proof/` (nu de la folderul tău).
Apoi listează arhiva ca s-o verifici.

**Rezultat așteptat**

`.cache-sync/out/proof.tar` conține folderul `proof` și fiecare fișier din el, numite
`proof/...`, iar lista ei a fost pe ecran.
