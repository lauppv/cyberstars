```message
Omar: Ieri Dusty a avut nevoie de o hartă desenată de mine de mână. Nu pot să desenez harta întregului Marte. Când o să vadă singur stâncile?
Ines: Astăzi. I-am montat doi ochi pe bot. Doar că nu văd lumina. Aud.
```

Ai strigat vreodată la munte și ți-ai auzit propria voce întorcându-se? Dacă s-a întors
repede, stânca era aproape. Dacă a durat mult, stânca era departe. Așa se orientează un
liliac pe întuneric, iar Dusty va face la fel.

Piesa de pe botul lui Dusty este un **senzor ultrasonic**. Un „ochi” este un difuzor mic.
Celălalt este un microfon. Sunetul pe care îl scoate este atât de înalt, încât nu îl poți
auzi.

```wiring
9 -> TRIG
10 <- ECHO
```

### Întrebi, iar el răspunde

Senzorul nu face nimic singur. Îi ceri o măsurătoare, iar întrebarea este un puls pe pinul
`TRIG`: HIGH timp de cel puțin **10 microsecunde**, apoi din nou LOW. Apoi senzorul
strigă, ascultă și răspunde pe pinul `ECHO`:

```signal
caption: Întrebi pe TRIG. Senzorul răspunde pe ECHO
TRIG: LOW 200us, HIGH [10us], LOW 4ms
ECHO: LOW 460us, HIGH [3ms], LOW 750us
```

Deocamdată ne interesează doar întrebarea. Răspunsul îl vei citi în lecția următoare.

### A milioana parte dintr-o secundă

O microsecundă este a milioana parte dintr-o secundă. `delay` nu ne poate ajuta aici: cel
mai mic pas al lui este de o milisecundă, de o sută de ori prea lung. Pentru timpi foarte
scurți există altă funcție:

```cpp
delayMicroseconds(10);
```

Funcționează ca `delay`, doar că numărul înseamnă microsecunde. Exemplul de mai jos trimite
pulsuri scurte pe pinul LED-ului, atât de scurte încât ochiul tău vede doar o lumină slabă:

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delayMicroseconds(200);
  digitalWrite(LED, LOW);
  delayMicroseconds(1800);
}
```

### Nu prea des

După fiecare întrebare, dă-i timp senzorului. Dacă întrebi din nou cât timp sunetul vechi
e încă în aer, ecoul vechi se întoarce și senzorul îl ia drept cel nou. Zece întrebări pe
secundă e un ritm bun.

---

## Misiune: Zece întrebări pe secundă

Programul tău are deja gata funcția `mergi()` din Partea 3. Fă-l pe Dusty să se rotească
încet pe loc cu `mergi(100, -100)`, ca lumina din vârful unui far, ca să ajungă cu botul
spre fiecare stâncă din jurul lui.

Cât timp se rotește, trimite un puls de 10 microsecunde pe `TRIG`, de **zece ori pe
secundă**, la nesfârșit. Pune ambii pini în modul potrivit: pe unul trimiți, pe celălalt
asculți.

Apasă Rulează și uită-te la Dusty: fiecare întrebare este o rază subțire din botul lui, iar
unde întâlnește o stâncă vezi un punct. Apoi uită-te la osciloscop. Vezi răspunsul pe a
doua linie?

**Rezultat așteptat**

Dusty se tot rotește. Un puls scurt pleacă pe TRIG la fiecare 100 de milisecunde, iar după
fiecare se întoarce unul mai lung pe ECHO.

```found-in
Să trimiți un sunet și să aștepți să se întoarcă e un truc vechi și isteț.
- ship: Navele măsoară cât de adâncă e marea cu un sunet care se întoarce de pe fund.
- heart: Medicul vede un copil înainte să se nască, folosind un sunet prea înalt ca să fie auzit.
- car: Punctele mici și rotunde de pe bara unei mașini sunt senzori ca al lui Dusty.
```
