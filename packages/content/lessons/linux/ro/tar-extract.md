`x` (e**x**tract) scoate fișierele înapoi dintr-o arhivă:

În folderul de exercițiu de mai jos e doar `photos.tar`. Uită-te în el cu
`tar -tf photos.tar`, apoi:

```playground
extract
```

```bash
tar -xf photos.tar
```

`ls` arată acum `photos` lângă arhivă, iar `ls photos` cele două poze ale lui. Arhiva e
tot acolo.

Fișierele ies în folderul în care stai, cu folderele păstrate de arhivă. Două obiceiuri
țin lucrurile în ordine:

- **Uită-te întâi**: `tar -tf photos.tar` arată ce va ieși și unde.
- **Alege unde**: `-C dir` despachetează în alt folder, care trebuie să existe.

```playground
into
```

```bash
mkdir unpacked
tar -xf photos.tar -C unpacked
```

`tree unpacked` arată unde a ieșit totul:

```text
unpacked
`-- photos
    |-- beach.jpg
    `-- mountains.jpg

2 directories, 2 files
```

Nu trebuie să iei tot. Numele scrise după arhivă aleg doar acele fișiere, scrise exact cum
le listează `tar -tf`:

```playground
pick
```

```bash
tar -xf photos.tar -C unpacked photos/beach.jpg
```

Aici `unpacked` e pregătit. `tree unpacked` arată o singură poză, `beach.jpg`, în
folderul ei `photos`.

O arhivă nu poate fi citită cu `cat`: e un fișier lung cu nume și conținut lipite. O
despachetezi sau o listezi.

---

## Misiune: Backup-ul săptămânal

Adminii țin un backup săptămânal al folderului HR în
`halvenor/backups/weekly/hr-2026-w47.tar`. Listează ce conține fără să-l despachetezi. Apoi
scoate **doar** lista de bonusuri, în `~/.cache-sync/unpacked`.

**Rezultat așteptat**

Lista arhivei a fost pe ecran, iar `.cache-sync/unpacked` conține `hr/bonus-list.txt` din
ea și nimic altceva.
