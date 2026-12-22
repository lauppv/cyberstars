```message
Omar: Azi e praf în aer, iar numerele lui Dusty pentru lumină sar ca o broască. 620, 380, 540. Pe care să-l cred?
Ines: Și Dusty sare odată cu ele. Merge atât de repede cât îi permite lumina, așa că acum merge repede, încet, repede, ca o mașină cu un începător la volan.
```

Pe niciunul și pe toate. Fiecare număr e adevărat, pentru o clipă foarte scurtă. Un fir de
praf a zburat pe deasupra senzorului, iar numărul a scăzut. O clipă mai târziu, soarele a
revenit.

Nu clipa asta vrei să o știi. Vrei să știi câtă lumină e **azi**. Dacă întrebi un singur
om cât de înalți sunt oamenii din școala ta, poți primi un răspuns foarte ciudat. Dacă
întrebi douăzeci, cele ciudate nu mai contează atât de mult.

### Media

Adună toate citirile și împarte la câte sunt. O citire prea mare și una prea mică se
anulează una pe alta.

Ai nevoie de o variabilă care începe de la 0 și crește cu fiecare citire. Iată cinci
aruncări cu zarul. `random(1, 7)` dă un număr de la 1 la 6:

```cpp run
void setup() {
  Serial.begin(9600);

  int suma = 0;
  for (int i = 0; i < 5; i++) {
    int zar = random(1, 7);
    Serial.println(zar);
    suma = suma + zar;
  }

  Serial.print("Media: ");
  Serial.println(suma / 5.0);
}

void loop() {
}
```

Dacă arunci de cinci ori, media poate fi oricât între 2 și 5. Dacă arunci de o sută de
ori, va fi aproape de 3,5. Schimbă numărul din buclă și vezi. Mai multe aruncări dau un
răspuns mai liniștit.

### Două lucruri de urmărit

**Dă-le timp citirilor.** `analogRead` are nevoie doar de o zecime de milisecundă. Dacă
citești de douăzeci de ori fără pauză, toate cele douăzeci de citiri cad în același moment,
sub același fir de praf. Ai întrebat de douăzeci de ori, dar mereu același om. Întinde-le
pe o secundă.

**Ai grijă la cutie.** O citire poate fi 1023. Douăzeci dintre ele fac 20.460, iar asta
încape într-un `int`. Dar o sută? Știi unde ajungem. Când aduni multe citiri, folosește un
`long`.

---

## Misiune: Un număr liniștit

Programul tău are deja gata funcția `mergi()` din Partea 3. Iar și iar:

- fă **20 de citiri** ale luminii, la 50 de milisecunde una de alta
- trimite media lor. Doar numărul, câte unul pe rând.
- mergi înainte cu media împărțită la 4, la fel pe ambele părți, ca în prima lecție cu
  senzorul de lumină

**Rezultat așteptat**

Cam o dată pe secundă primești un număr. Lumina sare între 350 și 670, și totuși numerele
tale rămân aproape de 512. Dusty merge cu viteză constantă, la jumătate din putere, orice
ar face praful.

```found-in
Mediile sunt peste tot, pentru că nimic din lumea reală nu stă pe loc.
- scale: Un cântar de bucătărie măsoară de multe ori și apoi îți arată un singur număr.
- heart: Un ceas îți numără bătăile inimii timp de multe secunde înainte să spună cât de repede bate.
- phone: Telefonul adună multe poze făcute pe întuneric ca să obțină una bună.
```
