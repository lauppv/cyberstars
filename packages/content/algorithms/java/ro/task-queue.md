Creează o clasă **Sarcina**, cu un nume și o prioritate, și o clasă **CoadaSarcini**, care ține sarcinile care așteaptă să fie făcute. Sarcina cu prioritatea cea mai mare este făcută mereu prima. Dacă două sarcini au aceeași prioritate, cea adăugată prima este făcută prima. `CoadaSarcini` trebuie să aibă:

- `adaugaSarcina(String nume, int prioritate)`: adaugă o sarcină nouă
- `urmatoareaSarcina()`: elimină următoarea sarcină de făcut și o returnează

Citește comenzile de la stdin și afișează rezultatul fiecărei comenzi `urmatoarea` și `numar`.

### Date de intrare

- Linia 1: un număr întreg N, numărul de comenzi (1 <= N <= 2·10^4)
- Următoarele N linii: câte o comandă pe linie

Comenzi:

- `adauga NUME P`: adaugă o sarcină cu numele NUME și prioritatea P. NUME are între 1 și 20 de litere englezești (1 <= P <= 100). Nu afișa nimic.
- `urmatoarea`: elimină următoarea sarcină și afișează-i numele, sau afișează `Goala` dacă nu așteaptă nicio sarcină
- `numar`: afișează numărul de sarcini care așteaptă

### Rezultat

- Câte o linie pentru fiecare comandă `urmatoarea` și `numar`

### Exemple

```
Intrare:
8
adauga write 2
adauga test 5
adauga deploy 5
urmatoarea
urmatoarea
numar
urmatoarea
urmatoarea

Ieșire:
test
deploy
1
write
Goala
```

```
Intrare:
5
adauga email 1
numar
urmatoarea
numar
urmatoarea

Ieșire:
1
email
0
Goala
```

```
Intrare:
7
adauga cook 3
adauga clean 3
adauga shop 3
urmatoarea
adauga rest 4
urmatoarea
urmatoarea

Ieșire:
cook
rest
clean
```

`rest` a fost adăugată ultima, dar are prioritatea cea mai mare, așa că trece înaintea lui `clean` și `shop`.

```
Intrare:
6
adauga low 1
adauga high 100
adauga middle 50
urmatoarea
urmatoarea
urmatoarea

Ieșire:
high
middle
low
```
