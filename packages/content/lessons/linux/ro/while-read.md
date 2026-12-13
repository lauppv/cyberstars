`for` trece prin cuvinte. Ca să treci prin **liniile** unui fișier, fiecare întreagă,
folosește o buclă `while` cu `read`:

```bash
while read -r name
do
  echo "Hello, $name"
done < names.txt
```

`read -r name` ia următoarea linie în `name`; bucla merge cât timp e o linie de citit.
Fișierul intră prin `<` după `done`, așa că toată bucla îl citește.

`-r` păstrează un `\` din linie așa cum e. O linie poate fi și despărțită în mai multe
variabile: `while read -r first last` pune primul cuvânt în `first` și restul în `last`.

`while` singur repetă cât timp comanda lui merge, ca un `if` care se repetă:

```bash
while [ ! -f done.txt ]
do
  sleep 5
done
```

așteaptă până apare `done.txt`.

---

## Misiune: Lista de urmărire

Scrie `.cache-sync/tools/watch.sh`. Primește două fișiere: întâi o listă de urmărire, cu
un cont pe linie, apoi un registru. Pentru fiecare cont din listă, în ordinea listei,
afișează contul, două puncte și câte linii din registru îl pomenesc: `HX-9035: 3`.

**Rezultat așteptat**

Pentru orice listă și orice registru, scriptul afișează o linie pe cont,
`<cont>: <număr>`, în ordinea listei.
