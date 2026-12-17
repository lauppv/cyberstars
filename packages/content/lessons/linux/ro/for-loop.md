Să faci același lucru cu fiecare fișier dintr-un folder e cel mai des motiv pentru care
scrii un script. O **buclă for** rulează aceleași comenzi o dată pentru fiecare element
al unei liste:

În terminalul de exercițiu de mai jos, scrie bucla pe o linie, cu `;` acolo unde se
rup liniile: `for name in Ana Mihai Ioana; do echo "Hello, $name"; done`.

```playground
names
```

```bash
for name in Ana Mihai Ioana
do
  echo "Hello, $name"
done
```

```text
Hello, Ana
Hello, Mihai
Hello, Ioana
```

Trei nume, trei ture, trei linii.

La fiecare tură, variabila (aici `name`) ține următorul element. Comenzile dintre `do` și
`done` sunt corpul buclei; le pui mai la dreapta doar pentru cititor.

Cu un wildcard, lista e fiecare fișier care se potrivește:

Încearcă pe o linie în folderul de exercițiu de mai jos: `for f in photos/*.jpg; do echo "$f"; done`.

```playground
files
```

```bash
for f in photos/*.jpg
do
  echo "$f"
done
```

```text
photos/beach.jpg
photos/mountains.jpg
```

Două poze; `photos/notes.txt` nu s-a potrivit cu `*.jpg`.

`$f` e calea așa cum a scris-o modelul: `photos/beach.jpg`. Fișierele vin în ordinea
numelor. Când vrei doar numele, `basename "$f"` îl afișează: `beach.jpg`.

O capcană: când nimic nu se potrivește, modelul rămâne cum e, iar bucla rulează o dată cu
`$f` ținând `photos/*.jpg`. Pune `shopt -s nullglob` aproape de începutul scriptului, iar
un model care nu se potrivește cu nimic devine nimic: bucla atunci nu rulează deloc.

`do` poate sta pe prima linie, după un `;`: `for f in *.txt; do`.

---

## Misiune: Fiecare log

Scrie `.cache-sync/tools/sizes.sh`. Primind un folder ca prim argument, afișează câte o
linie pentru fiecare fișier `.log` din el, în ordinea numelor: calea fișierului ca
`folder/nume`, două puncte, apoi câte linii are. De exemplu: `logs/mail.log: 8 lines`.

Trebuie să meargă pentru orice număr de loguri: niciunul, câteva sau multe.

**Rezultat așteptat**

Pentru orice folder, câte o linie pe log, `<folder>/<nume>: <număr> lines`, în ordinea
numelor, și nimic pentru un folder fără loguri.
