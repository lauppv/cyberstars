`x` (e**x**tract) scoate fișierele înapoi dintr-o arhivă:

```bash
tar -xf photos.tar
```

Fișierele ies în folderul în care stai, cu folderele păstrate de arhivă. Două obiceiuri
țin lucrurile în ordine:

- **Uită-te întâi**: `tar -tf photos.tar` arată ce va ieși și unde.
- **Alege unde**: `-C dir` despachetează în alt folder, care trebuie să existe.

```bash
mkdir unpacked
tar -xf photos.tar -C unpacked
```

Nu trebuie să iei tot. Numele scrise după arhivă aleg doar acele fișiere, scrise exact cum
le listează `tar -tf`:

```bash
tar -xf photos.tar -C unpacked photos/beach.jpg
```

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
