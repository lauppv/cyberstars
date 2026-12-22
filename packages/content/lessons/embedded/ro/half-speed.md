```message
Ines: Viteză maximă, stop, viteză maximă, stop... Săracele mele șuruburi! Nu poate merge ca un om normal?
```

Până acum ai avut două viteze: tot și nimic. Cu `digitalWrite`, un pin poate fi doar HIGH sau LOW,
deci cum ar putea exista ceva între ele? Pentru asta există altă funcție, care îți dă 256 de viteze.

### analogWrite

`analogWrite(pin, putere)` primește un număr de la 0 la 255:

- 0 înseamnă oprit, la fel ca LOW
- 255 înseamnă putere maximă, la fel ca HIGH
- 128 e cam jumătate

De ce 255 și nu 100? Pentru că numărul e ținut într-un byte, iar 255 e cel mai mare număr care
încape în el. Ai văzut deja cutia aceea: `uint8_t`.

Aici Dusty merge cu trei viteze, câte o secundă cu fiecare. Uită-te cât de departe ajunge cu fiecare:

```cpp run motors
#define DIR_STANGA 4
#define VITEZA_STANGA 5
#define DIR_DREAPTA 7
#define VITEZA_DREAPTA 6

void putere(int valoare) {
  analogWrite(VITEZA_STANGA, valoare);
  analogWrite(VITEZA_DREAPTA, valoare);
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  pinMode(DIR_DREAPTA, OUTPUT);
  pinMode(VITEZA_DREAPTA, OUTPUT);
  digitalWrite(DIR_STANGA, HIGH);
  digitalWrite(DIR_DREAPTA, HIGH);

  putere(60);
  delay(1000);
  putere(130);
  delay(1000);
  putere(255);
  delay(1000);
  putere(0);
}

void loop() {
}
```

### De la procente la 255

Oamenii gândesc în procente, cipul gândește în 255. Ca să treci de la unul la altul, ia procentul,
înmulțește-l cu 255 și împarte la 100. Pentru 20%, asta înseamnă 20 \* 255 / 100 = 51.

Poți lăsa cipul să calculeze. Dar ai grijă la ordine. În C, `20 / 100` este 0, pentru că numerele
întregi aruncă tot ce vine după virgulă. Înmulțește întâi, împarte la sfârșit.

### Nu orice pin poate asta

`analogWrite` merge doar pe câțiva pini: 3, 5, 6, 9, 10 și 11. Pe o placă adevărată au un mic val
lângă număr, `~5`. Pe ceilalți primești doar pornit sau oprit. De aceea Ines a legat cei doi pini de
viteză la 5 și 6, și nu la oricare i-ar fi plăcut ei.

Cum poate un pin care știe doar HIGH și LOW să dea jumătate din puterea lui? Ăsta e secretul lecției
următoare.

---

## Misiune: Un drum liniștit

Mergi drept înainte la **40%** din puterea maximă timp de **trei secunde**. Apoi oprește-te.

**Rezultat așteptat**

Dusty merge liniștit înainte, cam un metru în trei secunde, și se oprește.

```found-in
Majoritatea motoarelor și a lămpilor nu sunt doar pornite sau oprite. Au și toate treptele dintre cele două.
- fan: Ventilatorul unui calculator se învârte încet când calculatorul e rece și repede când e fierbinte.
- lamp: O lampă cu variator dă puțină lumină seara și mai multă când citești.
- phone: Ecranul telefonului tău se întunecă noaptea în același fel.
```
