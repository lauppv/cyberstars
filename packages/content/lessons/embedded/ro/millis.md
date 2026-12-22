```message
Omar: Azi Dusty merge opt secunde, până la stânca mare. Iar în timp ce merge vreau să îi apăs butonul și să îl întreb: de cât timp ești treaz?
Ines: Dacă așteaptă cu un delay de opt secunde, nu poate răspunde. Opt secunde nu aude nimic.
```

Până acum Dusty măsura timpul așa cum numeri oile: așteaptă o secundă, adună unu.
Funcționează doar dacă nu faci nimic altceva între timp. Dar există o cale mai bună. Cipul
are un ceas al lui, care merge tot timpul, orice ar face programul tău.

### millis

`millis()` îți dă numărul de milisecunde trecute de când a pornit programul. Nu trebuie
să îl pornești. Îl întrebi oricând vrei:

```cpp run
void setup() {
  Serial.begin(9600);
}

void loop() {
  unsigned long acum = millis();
  Serial.println(acum);
  delay(random(100, 1500));
}
```

Programul doarme alt timp la fiecare tură și totuși fiecare număr e corect. E ca atunci
când te uiți la ceasul de pe perete. Ceasului nu îi pasă cât timp te-ai uitat în altă
parte.

### Cât a durat?

O privire la ceas îți spune puțin. Două priviri îți spun cât a durat ceva. A doua minus
prima, ca la un cronometru:

```cpp
unsigned long inceput = millis();
// aici se intampla ceva
unsigned long durata = millis() - inceput;
```

Această scădere mică este inima acestei părți a cursului. O vei scrie în fiecare lecție
de aici înainte.

### Cutia potrivită

Milisecundele cresc repede. După o jumătate de minut sunt mai mult de 32.767, iar un `int`
e plin. Deci pentru timpi folosește mereu `unsigned long`. Se umple abia după 49 de zile.

Ai folosit mult `delay` și ți-a fost de mare ajutor. Dar cât așteaptă, Dusty e surd, orb
și nu se poate mișca. Cu un ceas, Dusty poate face altceva și se poate uita din când în
când cât e ora. Exact asta faci când gătești.

---

## Misiune: Opt secunde până la stâncă

Programul tău are deja gata funcția `mergi()` din Partea 3.

- La început, mergi înainte cu `mergi(150, 150)`.
- Când ceasul cipului arată 8000 de milisecunde sau mai mult, oprește roțile. Stânca e
  imediat după.
- De fiecare dată când cineva apasă butonul, în orice moment, trimite câte secunde
  **întregi** au trecut de când a pornit programul:

```text
Treaz: 7 s
```

O apăsare dă un singur rând. Butonul tremură, ca de obicei.

**Rezultat așteptat**

Dusty merge și se oprește în fața stâncii după opt secunde. Apasă în timp ce merge sau
mult după aceea, iar Dusty îți spune timpul corect.

```found-in
Aproape fiecare aparat are un ceas care numără din clipa în care a fost pornit.
- router: Un router îți poate spune de câte zile funcționează.
- plane: Un avion își numără orele de zbor, ca să se știe când are nevoie de o verificare.
- gamepad: Un joc știe cât timp te-ai jucat, iar unele îți spun să te odihnești.
```
