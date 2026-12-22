```message
Omar: Am notat un traseu pentru mâine: înainte, dreapta, înainte. Sunt doar trei cuvinte. De ce are programul tău patruzeci de linii?
```

Pentru că fiecare mișcare are nevoie de patru linii: două direcții și două viteze. Iar în liniile acelea
nu se mai vede traseul. E timpul să faci ce ai făcut la codul Morse: ascunde pinii într-o funcție și
dă-i un nume.

### Un număr pentru ambele întrebări

Un motor are două întrebări, încotro și cât de repede. Dar un singur număr poate răspunde la amândouă. Un
număr mai mare ca zero înseamnă înainte, iar unul mai mic ca zero înseamnă înapoi. Deci 200 e repede
înainte, -200 e repede înapoi, iar 0 e stop.

Atunci o mișcare are nevoie de doar două numere, câte unul pentru fiecare parte:

```cpp
mergi(200, 200);     // inainte
mergi(-100, -100);   // incet inapoi
mergi(0, 0);         // stop
```

În interiorul funcției, pentru fiecare parte:

1. E numărul mai mare ca zero? Atunci direcția e HIGH, altfel e LOW.
2. Puterea nu are minus. `abs(x)` îți dă numărul fără semnul lui.

Hai să o construim întâi pentru o singură parte:

```cpp run motors
#define DIR_STANGA 4
#define VITEZA_STANGA 5

void laturaStanga(int viteza) {
  viteza = constrain(viteza, -255, 255);
  digitalWrite(DIR_STANGA, viteza > 0);
  analogWrite(VITEZA_STANGA, abs(viteza));
}

void setup() {
  pinMode(DIR_STANGA, OUTPUT);
  pinMode(VITEZA_STANGA, OUTPUT);
  laturaStanga(150);
  delay(1000);
  laturaStanga(-150);
  delay(1000);
  laturaStanga(0);
}

void loop() {
}
```

`viteza > 0` e fie adevărat, fie fals, iar asta e același lucru cu HIGH sau LOW. Așa că nu ai nevoie de
un `if`.

### Ține-l între garduri

La ce folosește `constrain`? Ține un număr între alte două. `constrain(300, -255, 255)` dă 255.
`analogWrite` știe doar de la 0 la 255. Dacă îi dai 300, nu se plânge, ci ia doar ultimii opt biți ai
numărului, și iese 44. Ai cerut mai mult decât viteza maximă, iar Dusty merge încet. Azi nu ai scrie
niciodată 300. Dar în curând numerele astea o să vină din calcule, și atunci se întâmplă.

---

## Misiune: Traseul lui Omar

Scrie `mergi(stanga, dreapta)` pentru ambele părți. Apoi parcurge cu ea traseul lui Omar:

1. înainte două secunde, cu puterea 200
2. un sfert de tură spre dreapta, pe loc
3. din nou înainte două secunde, cu puterea 200
4. stop

Nu uita de opririle scurte dintre mișcări. Puterea 100 îl întoarce pe Dusty 46 de grade într-o secundă.

**Rezultat așteptat**

Dusty merge în formă de L: cam 1,4 metri înainte, apoi tot atât spre dreapta.

```found-in
Programele bune ascund detaliile mici în spatele unor nume care spun ce fac.
- drone: Programul pilotului spune „sus” sau „stânga”, iar o funcție calculează patru motoare.
- gamepad: Un joc spune „sari”, iar undeva dedesubt mulți pași mici fac asta să se întâmple.
- robot: Unui braț robotic îi spui unde să ajungă, nu ce motor trebuie să se rotească.
```
