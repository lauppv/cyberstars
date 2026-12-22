```message
Ines: Acum întreabă-l ceva util. Cât de repede se rotește Dusty? Răspunsul e în sertarele 1 și 2.
Omar: În două sertare? Pentru un singur număr?
```

Un registru ține un byte, iar un byte se termină la 255. Giroscopul vrea să spună lucruri ca
„1.204”. Așa că taie numărul în două și pune câte o jumătate în fiecare sertar.

### Zeci și unități

Poți face asta și cu numere obișnuite. Ia 47 și taie-l în două cifre, 4 și 7. Ca să le pui
la loc împreună, spui: prima valorează de zece ori mai mult. 4 \* 10 + 7 = 47.

La bytes, primul nu valorează de zece ori mai mult, ci de 256 de ori. Cei doi se numesc
**byte-ul de sus** (high byte) și **byte-ul de jos** (low byte):

> număr = sus \* 256 + jos

Cu biți e și mai ușor. Muți byte-ul de sus cu opt locuri la stânga și pui byte-ul de jos în
locurile libere:

```cpp run
void setup() {
  Serial.begin(9600);
  uint8_t sus = 4;
  uint8_t jos = 180;
  int numar = (sus << 8) | jos;
  Serial.println(numar);
  Serial.println(sus * 256 + jos);
}

void loop() {
}
```

Știi `<<` și `|` de la cele opt răspunsuri dintr-un byte. E același truc, doar cu bucăți mai
mari.

### Amândoi deodată

Ceri ambii bytes dintr-o singură mișcare. Giroscopul îți dă sertarul 1, apoi trece singur la
sertarul 2:

```cpp
Wire.requestFrom(GYRO, 2);
uint8_t sus = Wire.read();
uint8_t jos = Wire.read();
```

Nu-i cere unul câte unul. Între cele două întrebări, numărul se poate schimba. Atunci
primești jumătatea de sus a numărului vechi și jumătatea de jos a celui nou, iar împreună
sunt ceva ce n-a existat niciodată.

Și citește-i pe două rânduri separate, ca mai sus. În `(Wire.read() << 8) | Wire.read()`
nu-ți promite nimeni care dintre ei e citit primul.

### Zecimi

Un ultim pas. Piesa aceasta nu trimite grade, ci **zecimi** de grad. 1.204 înseamnă 120,4
grade pe secundă. Mulți senzori fac asta, pentru că așa nu e nevoie de virgulă. Împarte la
10.0, cu tot cu `.0`.

---

## Misiune: Cât de repede se rotește?

Dusty deja se rotește pe loc spre dreapta. **De două ori pe secundă**, trimite viteza lui de
rotire în grade pe secundă, cu tot cu partea de după virgulă. Doar numărul, câte unul pe
rând.

Viteza de rotire e în registrele 1 (byte-ul de sus) și 2 (byte-ul de jos), în zecimi de
grad.

**Rezultat așteptat**

Cam 46. Ai măsurat odată numărul acesta cu un ceas. Acum Dusty îl simte.

```found-in
Numerele mari călătoresc în bucăți mici, iar cineva le pune din nou împreună.
- phone: Busola și senzorul de rotire ale unui telefon trimit bytes de sus și de jos exact așa.
- camera: Luminozitatea fiecărui punct dintr-un aparat foto bun are nevoie de doi bytes.
- speaker: Fiecare bucățică dintr-un cântec de pe telefonul tău e un număr făcut din doi bytes.
```
