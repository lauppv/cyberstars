Un disc plin oprește totul: logurile nu mai pot fi scrise, încărcările eșuează, bazele de
date îngheață. Două comenzi găsesc spațiul.

**df** (disk free) arată fiecare disc: mărimea lui, cât e folosit, cât a rămas și unde e
montat. `-h` scrie mărimile pentru oameni, în K, M și G:

Încearcă în terminalul de exercițiu de mai jos:

```playground
disk
```

```bash
df -h ~
```

```text
Filesystem      Size  Used Avail Use% Mounted on
tmpfs            16M     0   16M   0% /home/student
```

Folderul tău acasă e aici un disc mic, de 16 MB, încă gol. Creează un fișier și
rulează din nou: `Used` crește.

Dacă primește o cale, `df` arată doar discul pe care e acea cale.

**du** (disk usage) spune cât spațiu ocupă fișierele și folderele. `-s` dă un singur
total pentru fiecare nume, în loc de fiecare folder din el, iar `-h` îl face din nou ușor
de citit:

```playground
usage
```

```bash
du -sh photos/*
```

```text
300K	photos/2024
120K	photos/2025
```

Două foldere cu poze, fiecare cu totalul lui. Apoi `du -sh * | sort -h` dă aici o
singură linie, `420K photos`, pentru că `photos` e singurul nume din folder.

`du -sh * | sort -h` pune cel mai mare la final: cel mai rapid mod de a afla ce umple un
disc.

---

## Misiune: Discul plin

Exportul blocat a umplut și discul. Află:

1. Cât spațiu a rămas pe discul folderului tău, în mărimi pentru oameni.
2. Ce folder din `halvenor/data` ocupă cel mai mult spațiu: arată mărimea fiecăruia.

Apoi găsește fișierul scris pe jumătate pe care exportul l-a lăsat în acel folder și
șterge-l. Nimic altceva nu pleacă.

**Rezultat așteptat**

Spațiul liber de pe discul folderului tău și mărimea fiecărui folder din `halvenor/data`
sunt pe ecran, iar fișierul `.part` lăsat de export a dispărut, restul a rămas.
