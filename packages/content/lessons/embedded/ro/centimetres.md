```message
Omar: Dusty scrie „3675”, apoi „4158”, apoi tot mai mult, pe măsură ce se îndepărtează. Trei mii șase sute șaptezeci și cinci de ce? Pot să primesc rezultatul în centimetri, ca oamenii normali?
```

Ai un timp și vrei o distanță. Ce le leagă este viteza sunetului.

### Cât de repede merge sunetul?

Sunetul parcurge vreo 343 de metri pe secundă. Pentru noi e repede. Dar pentru un cip care
numără microsecunde e încet: într-o microsecundă, sunetul înaintează doar o treime de
milimetru. Are nevoie de vreo **29 de microsecunde pentru un centimetru**.

Deci distanța e timpul împărțit la 29? Aproape. Gândește-te la drumul sunetului. Merge
până la stâncă **și se întoarce**. Face drumul de două ori:

```text
   Dusty  ----------------->  stanca
          <-----------------
```

Deci fiecare centimetru dintre Dusty și stâncă costă 2 \* 29 = 58 de microsecunde. Un ecou
de 1160 de microsecunde înseamnă 1160 / 58 = 20 de centimetri.

Dacă vreodată distanțele tale sunt exact de două ori prea mari, acum știi ce jumătate de
drum ai uitat.

(Pe Marte cel adevărat aerul e foarte rar, iar sunetul e mai lent, așa că senzorul ăsta
abia dacă ar funcționa. Marte al lui Dusty are aer ca al nostru. Ne permitem această mică
minciună.)

### Pune totul într-o funcție

Vei avea nevoie de distanță în fiecare lecție de acum înainte. Trimiți pulsul, aștepți,
măsori, împarți: sunt cinci linii și nimeni nu vrea să le vadă în mijlocul unui program de
condus. Așa că dă-le un nume și lasă funcția să **returneze** numărul:

```cpp
long distanta() {
  // intreaba, asculta, imparte
  return ...;
}
```

Atunci restul programului poate spune `if (distanta() < 50)` și se citește ca o propoziție
obișnuită.

Iată o funcție care returnează un număr, dar cu o treabă mai ușoară. Transformă minutele
în secunde:

```cpp run
long secunde(int minute) {
  return minute * 60L;
}

void setup() {
  Serial.begin(9600);
  Serial.println(secunde(2));
  Serial.println(secunde(1440));
}

void loop() {
}
```

---

## Misiune: O riglă din sunet

Programul tău are deja gata funcția `mergi()` din Partea 3. Lasă-l pe Dusty să înainteze
încet spre stânca din față cu `mergi(60, 60)`.

Scrie `distanta()`, astfel încât să returneze distanța până la stâncă în centimetri
întregi. Apoi folosește-o ca să trimiți un rând de două ori pe secundă:

```text
Distanta: 300 cm
```

Numărul este cel pe care îl măsoară Dusty. Folosește 9600 baud.

Dusty încă nu se oprește singur, așa că rularea de pe pagină se termină înainte să ajungă
la stâncă. În lecția următoare va folosi numărul acesta ca să se oprească.

**Rezultat așteptat**

Numerele scad pe măsură ce Dusty se apropie, cu vreo 10 centimetri pe rând. Sunt corecte
și pentru o stâncă îndepărtată, și pentru una apropiată. Unul sau doi centimetri în plus
sau în minus sunt ceva normal.

```found-in
Ori de câte ori știi viteza și timpul, știi și drumul.
- drone: O dronă aproape de sol își măsoară înălțimea cu sunet, în același fel.
- parking: Parcările folosesc astfel de senzori deasupra fiecărui loc, ca să vadă care sunt libere.
- construction: Constructorii măsoară camerele cu o cutiuță care face același lucru cu lumină.
```
