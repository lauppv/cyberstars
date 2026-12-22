```message
Omar: I-am spus lui Dusty să meargă 7200 de milimetri, până la poalele unei stânci mari, și să calculeze singur cât durează. A zis: „Merg -9 ms”. Apoi nu s-a mai oprit și a lovit stânca!
Ines: Minus nouă milisecunde? Plănuia să ajungă înainte să plece?
```

Programul era corect. Și numerele erau bune. Și totuși răspunsul a ieșit greșit. Rulează și
vezi cu ochii tăi, pe un exemplu mai mic:

```cpp run
void setup() {
  Serial.begin(9600);
  int pasi = 300;
  int fiecare = 200;
  int total = pasi * fiecare;
  Serial.println(total);
}

void loop() {
}
```

300 ori 200 fac 60000. Dusty spune -5536.

### Orice variabilă e o cutie cu o mărime

O variabilă e o cutie mică în memoria cipului, iar într-o cutie încape doar atât cât încape.
Cipul lui Dusty are 2 kilobytes de memorie pentru tot. Telefonul tău are de milioane de ori mai
mult. Așa că aici cutiile sunt mici, iar un `int` ține mai puțin decât ești obișnuit:

| Tip             | Ține                                |
| --------------- | ----------------------------------- |
| `uint8_t`       | de la 0 la 255                      |
| `int`           | de la -32.768 la 32.767             |
| `unsigned int`  | de la 0 la 65.535                   |
| `long`          | cam de la -2 miliarde la 2 miliarde |
| `unsigned long` | de la 0 la aproximativ 4 miliarde   |

Ce se întâmplă când un număr e prea mare pentru cutia lui? O ia de la celălalt capăt, ca
kilometrajul unei mașini vechi, care trece de la 99999 înapoi la 00000. Pentru un `int`,
numărul de după 32.767 este -32.768. Nicio eroare, niciun avertisment. Singurul indiciu e un
răspuns ciudat.

`uint8_t` e cel mai mic: un byte, fără minus. O să îl vezi des de acum încolo, pentru că multe
lucruri de pe un cip încap între 0 și 255.

### Nu e de ajuns cutia pentru răspuns

Atunci hai să folosim `long` pentru total:

```cpp run
void setup() {
  Serial.begin(9600);
  int pasi = 300;
  int fiecare = 200;
  long total = pasi * fiecare;
  Serial.println(total);
}

void loop() {
}
```

Tot -5536! De ce? Cipul calculează întâi `pasi * fiecare` și abia apoi pune răspunsul în
`total`. Ambele numere sunt `int`, deci el calculează într-un `int`. Răspunsul e deja stricat
când ajunge în cutia mare.

Soluția e să faci `long` unul dintre **numere**, ca tot calculul să se facă într-un `long`:

```cpp run
void setup() {
  Serial.begin(9600);
  long pasi = 300;
  int fiecare = 200;
  long total = pasi * fiecare;
  Serial.println(total);
}

void loop() {
}
```

60000, în sfârșit. La un număr scris direct în cod, un `L` la sfârșit face același lucru:
`300L * 200`.

---

## Misiune: Stop la stâncă

Stânca cea mare e la 7200 de milimetri în față, iar Dusty merge 900 de milimetri pe secundă,
adică la fiecare 1000 de milisecunde. Cât timp trebuie să meargă? În milisecunde:

```text
7200 x 1000 : 900
```

Înmulțește întâi, apoi împarte. În numere întregi, 1000 : 900 e doar 1, iar restul s-ar pierde.

Lasă-l pe Dusty să calculeze singur din aceste trei numere și trimite răspunsul o singură dată,
la 9600 baud:

```text
Merg ... ms
```

cu numărul corect în locul punctelor. Apoi mergi înainte exact atât timp și oprește-te.
Funcțiile pentru roți din primele lecții sunt la sfârșitul programului tău.

**Rezultat așteptat**

Un singur rând cu numărul adevărat de milisecunde, fără minus. Dusty merge până la poalele
stâncii și se oprește în fața ei.

```found-in
Numerele prea mari pentru cutia lor au făcut necazuri adevărate.
- plane: În 2015, companiilor aeriene li s-a cerut să repornească din când în când un avion: un contor era prea mic.
- rocket: În 1996 s-a pierdut o rachetă după ce un număr nu a încăput în 16 biți.
- gamepad: În unele jocuri vechi, nivelul 256 era stricat, pentru că nivelul era ținut într-un byte.
```
