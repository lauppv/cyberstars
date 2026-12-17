Unele fișiere nu apar la un `ls` simplu: fișierele de setări au adesea un nume care
începe cu un punct, iar acestea sunt **ascunse**. Iar când ceva merge prost, prima
întrebare este ce fișier s-a schimbat ultimul.

Majoritatea comenzilor primesc **opțiuni**: un `-` și o literă care schimbă ce face
comanda.

`-a` (all) listează și numele ascunse:

Scrie întâi `ls` în folderul de exercițiu de mai jos, apoi `ls -a`, și compară:

```playground
all
```

```bash
ls -a
```

```text
.
..
.settings
notes.txt
photos
```

`ls` singur a arătat două nume; `ls -a` arată încă trei. `.settings` este un fișier
ascuns. `.` este folderul însuși, iar `..` cel de deasupra lui; orice folder le are pe
amândouă.

`-l` (long) dă câte o linie pentru fiecare nume, cu mai multe detalii:

```playground
long
```

```bash
ls -l
```

```text
total 4
-rw-r--r-- 1 student student 20 Nov 12  2025 notes.txt
drwxr-xr-x 2 student student 60 Nov 14  2025 photos
```

Prima literă spune ce este: `d` pentru folder, `-` pentru fișier. Urmează permisiunile,
proprietarul, mărimea în bytes, apoi data ultimei schimbări. Pentru o schimbare din
ultimele șase luni, `ls` scrie ora; pentru una mai veche, ca acestea, scrie anul.

`-t` (time) sortează după acea dată, cel mai nou primul. `-r` (reverse) întoarce orice
ordine. `-h` (human) scrie mărimile ca `4.0K` sau `2.3M` în loc de bytes, lângă `-l`.
Încearcă `ls -lt` aici: acum `photos` vine primul, pentru că s-a schimbat ultimul.

Opțiunile pot fi scrise separat sau împreună: `ls -l -a` și `ls -la` sunt același lucru.

---

## Misiune: Ce ascund

Adminii ascund fișierele pe care nu vor să le vadă nimeni punând un punct la începutul
numelui. Unul dintre ele este în `ops`: află-i numele.

Apoi află ce fișier din folderul de loguri a fost scris ultimul.

**Rezultat așteptat**

Numele fișierului ascuns din `ops` e pe ecran, iar logurile sunt listate cu cel scris
ultimul pe primul loc.
