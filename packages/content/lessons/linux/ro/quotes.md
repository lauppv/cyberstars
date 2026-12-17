Shell-ul desparte ce scrii după spații și dă unor semne un înțeles al lor: `$`, `*`, `(`,
`)`, `&`, `;`. Când un nume sau un text le conține, ghilimelele îi spun shell-ului să le
lase în pace.

Folderul de exercițiu de mai jos are un singur fișier, `my notes.txt`, cu un spațiu în nume. Încearcă:

```playground
spaces
```

```bash
cat my notes.txt
```

```text
cat: my: No such file or directory
cat: notes.txt: No such file or directory
```

Shell-ul i-a dat lui `cat` două nume. Între ghilimele, e unul singur:
`cat "my notes.txt"` afișează `Call the bank on Monday.`, la fel și `cat my\ notes.txt`.

| Scris            | Shell-ul                                                                |
| ---------------- | ----------------------------------------------------------------------- |
| `"my notes.txt"` | îl păstrează un singur cuvânt, dar tot citește `$nume` și `$( )` din el |
| `'my notes.txt'` | îl păstrează un singur cuvânt și nu schimbă **nimic** în el             |
| `my\ notes.txt`  | `\` ia înțelesul singurului caracter de după el                         |

```playground
dollar
```

```bash
echo "Price: $5"
echo 'Price: $5'
```

```text
Price:
Price: $5
```

Între ghilimele duble, `$5` a fost citit ca al cincilea argument, care e gol. Ghilimelele
simple păstrează textul exact cum a fost scris. Completarea cu Tab adaugă `\` pentru tine.

---

## Misiune: Numele incomod

1. Cineva a salvat raportul trimestrului ca `Q4 report (final).txt`, în
   `halvenor/data/exports`. Arată ce conține.
2. Pentru notițele cazului, afișează pe ecran exact această linie:
   `Total: $480 moved to HX`

**Rezultat așteptat**

Textul raportului e pe ecran, la fel și linia `Total: $480 moved to HX`, exact, cu `$`-ul
ei.
