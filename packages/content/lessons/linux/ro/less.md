Un fișier lung nu încape pe un ecran, iar `cat` trimite cea mai mare parte din el mai
departe înainte să apuci să-l citești. **less** arată un fișier câte un ecran pe rând și
te lasă să te miști prin el și să cauți în el. `man` își arată paginile la fel.

```bash
less report.txt
```

În `less`, aceste taste te mută:

| Tastă                 | Face                                   |
| --------------------- | -------------------------------------- |
| Spațiu sau `f`        | ecranul următor                        |
| `b`                   | un ecran înapoi                        |
| ↓ și ↑                | o linie în jos sau în sus              |
| `g` și `G`            | începutul și sfârșitul fișierului      |
| `/cuvânt`, apoi Enter | caută `cuvânt` înainte                 |
| `n` și `N`            | potrivirea următoare și cea anterioară |
| `q`                   | iese                                   |

`less -N` numerotează liniile, ca `cat -n`.

Terminalul de aici nu are un ecran pe care să dea pagini, așa că `less` afișează tot
fișierul deodată, ca `cat`, iar tu urci ca să-l citești. Pe calculatorul tău dă
paginile, și de asta există. Încearcă pe un raport de 60 de linii:

```playground
read
```

```bash
less report.txt
```

Toate cele 60 de linii vin deodată. Urcă la început: prima linie este
`Line 1: the shop was busy`.

---

## Misiune: Manualul

Adminii țin un manual lung în `ops`. Citește-l cu unealta făcută pentru fișiere lungi
și află ce spune despre zilele de vineri.

**Rezultat așteptat**

Manualul a fost afișat de unealta pentru fișiere lungi, iar tu știi ce spune despre
zilele de vineri.
