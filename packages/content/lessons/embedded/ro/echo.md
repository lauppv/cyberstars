```message
Ines: Ai pus întrebarea deja de o mie de ori. Pe tine nu te interesează răspunsul?
Omar: Ba da. Lasă-l pe Dusty să se îndepărteze încet de o stâncă, cu spatele, și spune-ne răspunsul pe parcurs. Dacă răspunsul e distanța, o să-l vedem crescând.
```

Ai văzut pe osciloscop: după fiecare întrebare, `ECHO` trece pe HIGH pentru un timp. Cât
rămâne pe HIGH, acela e răspunsul. Un puls scurt înseamnă că sunetul s-a întors repede,
deci stânca e aproape. Un puls lung înseamnă că e departe.

Senzorul nu trimite un număr. Trimite un **timp**, iar programul tău trebuie să îl măsoare.

### pulseIn

Ai putea scrie o buclă care numără cât timp pinul e pe HIGH, cum ai făcut cu butonul. Dar
aici contează câteva microsecunde, așa că există o funcție gata făcută pentru asta:

```cpp
unsigned long timp = pulseIn(ECHO, HIGH);
```

Face trei lucruri, unul după altul:

1. așteaptă până când pinul trece pe HIGH
2. pornește un cronometru
3. așteaptă până când pinul trece pe LOW și îți dă timpul în microsecunde

De ce `unsigned long`? Răspunsul poate fi mai mare de 32.767, iar tu știi ce se întâmplă
atunci într-un `int`.

Aici măsoară altceva. Programul nu apasă nimic singur: apasă tu butonul, iar el îți spune
cât l-ai ținut apăsat, în microsecunde. (Renunță după o secundă fără nicio apăsare și
spune 0.)

```cpp run button 20s
#define BUTON 12

void setup() {
  pinMode(BUTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  unsigned long timp = pulseIn(BUTON, LOW);
  if (timp > 20000) {
    Serial.println(timp);
  }
}
```

### Întâi întrebi, apoi asculți

Ordinea contează. Trimite pulsul pe `TRIG` și apelează `pulseIn` **imediat după** el.
Răspunsul vine la 250 de microsecunde după întrebare. Dacă faci ceva lent între ele, de
exemplu un `delay`, răspunsul a trecut deja, iar `pulseIn` așteaptă un ecou care nu mai
vine.

---

## Misiune: Măsoară ecoul

Programul tău are deja gata funcția `mergi()` din Partea 3. Pornește-l pe Dusty cu
spatele, încet, ca să se îndepărteze de stânca din fața lui, cu `mergi(-80, -80)`. Apoi,
de două ori pe secundă, întreabă senzorul și trimite lungimea ecoului în microsecunde,
doar numărul, singur pe rândul lui. Folosește 9600 baud.

La început, stânca e la vreo 60 de centimetri în fața lui Dusty. Ce număr primești primul?
Cum se schimbă în timp ce Dusty se îndepărtează?

**Rezultat așteptat**

Un rând nou la fiecare jumătate de secundă, iar numerele cresc pe măsură ce stânca e tot
mai departe. Nu cresc de fiecare dată cu exact la fel de mult. Niciun senzor nu e perfect.

```found-in
Mulți senzori răspund cu un timp, pentru că timpul e ușor de măsurat pentru un cip.
- tv: Televizorul știe ce buton ai apăsat după lungimea sclipirilor telecomenzii.
- bike: Un ciclocomputer măsoară timpul dintre două rotiri ale roții.
- satellite: GPS-ul îți găsește locul după timpul de care are nevoie un semnal ca să ajungă la tine.
```
