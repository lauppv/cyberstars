Unele fișiere nu apar la un `ls` simplu: fișierele de setări au adesea un nume care
începe cu un punct, iar acestea sunt **ascunse**. Iar când ceva merge prost, prima
întrebare este ce fișier s-a schimbat ultimul.

Majoritatea comenzilor primesc **opțiuni**: un `-` și o literă care schimbă ce face
comanda.

`-a` (all) listează și numele ascunse:

```bash
ls -a
```

```text
.
..
.settings
notes.txt
```

`.` este folderul însuși, iar `..` cel de deasupra lui; orice folder le are pe amândouă.

`-l` (long) dă câte o linie pentru fiecare nume, cu mai multe detalii:

```bash
ls -l
```

```text
total 8
drwxr-xr-x 2 student student 4096 Nov 12 09:30 photos
-rw-r--r-- 1 student student  120 Nov 14 18:02 notes.txt
```

Prima literă spune ce este: `d` pentru folder, `-` pentru fișier. Urmează permisiunile,
proprietarul, mărimea în bytes, apoi data și ora ultimei schimbări.

`-t` (time) sortează după acea oră, cel mai nou primul. `-r` (reverse) întoarce orice
ordine. `-h` (human) scrie mărimile ca `4.0K` sau `2.3M` în loc de bytes, lângă `-l`.

Opțiunile pot fi scrise separat sau împreună: `ls -l -a` și `ls -la` sunt același lucru.

---

## Misiune: Ce ascund

Adminii ascund fișierele pe care nu vor să le vadă nimeni punând un punct la începutul
numelui. Unul dintre ele este în `ops`: află-i numele.

Apoi află ce fișier din folderul de loguri a fost scris ultimul.

**Rezultat așteptat**

Numele fișierului ascuns din `ops` e pe ecran, iar logurile sunt listate cu cel scris
ultimul pe primul loc.
