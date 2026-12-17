`for` trece prin cuvinte. Ca să treci prin **liniile** unui fișier, fiecare întreagă,
folosește o buclă `while` cu `read`:

În folderul de exercițiu de mai jos, scrie bucla pe o linie:
`while read -r name; do echo "Hello, $name"; done < names.txt`.

```playground
lines
```

```bash
while read -r name
do
  echo "Hello, $name"
done < names.txt
```

```text
Hello, Ana Pop
Hello, Dan Ilie
Hello, Ioana Maria Stan
```

O tură pe linie, fiecare linie întreagă, cu tot cu spații.

`read -r name` ia următoarea linie în `name`; bucla merge cât timp e o linie de citit.
Fișierul intră prin `<` după `done`, așa că toată bucla îl citește.

`-r` păstrează un `\` din linie așa cum e. O linie poate fi și despărțită în mai multe
variabile: `while read -r first last` pune primul cuvânt în `first` și restul în `last`.
Încearcă `while read -r first last; do echo "$last"; done < names.txt` mai sus: `Pop`,
`Ilie` și `Maria Stan`.

`while` singur repetă cât timp comanda lui merge, ca un `if` care se repetă:

În terminalul de exercițiu de mai jos, creează întâi fișierul cu `touch done.txt`, apoi
rulează bucla pe o linie: `while [ ! -f done.txt ]; do sleep 5; done`.

```playground
wait
```

```bash
while [ ! -f done.txt ]
do
  sleep 5
done
```

Promptul revine imediat: fișierul e acolo, așa că bucla nu așteaptă deloc.

așteaptă până apare `done.txt`.

---

## Misiune: Lista de urmărire

Scrie `.cache-sync/tools/watch.sh`. Primește două fișiere: întâi o listă de urmărire, cu
un cont pe linie, apoi un registru. Pentru fiecare cont din listă, în ordinea listei,
afișează contul, două puncte și câte linii din registru îl pomenesc: `HX-9035: 3`.

**Rezultat așteptat**

Pentru orice listă și orice registru, scriptul afișează o linie pe cont,
`<cont>: <număr>`, în ordinea listei.
