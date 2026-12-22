```message
Omar: Mersul e perfect acum. Dar întoarcerile tot după ceas se fac. Când bateria e slabă, Dusty se rotește mai încet, iar 90 de grade devin 80. După patru întoarceri nu mai știu încotro privește.
```

Pot roțile să numere grade? Ele știu să numere doar centimetri. Dar când Dusty se rotește pe
loc, se rostogolesc și roțile lui. Iar cât se rostogolesc depinde de cât se rotește el.

### O întoarcere e un drum

Desenează totul văzut de sus. Dusty se rotește în jurul mijlocului său. Fiecare parte e la
44 de centimetri de mijloc, deci fiecare parte se rostogolește pe un cerc cu raza de 44 de
centimetri.

Cercul întreg are 2 × 3,14 × 44 = 276 de centimetri. Dacă Dusty face o tură completă,
fiecare roată se rostogolește 276 de centimetri. Iar la un sfert de tură se rostogolește un
sfert din atât, 69 de centimetri.

69 / 4,08 = **17 pulsuri**. Asta înseamnă un sfert de tură.

```text
tura intreaga       276 cm     68 pulsuri
jumatate de tura    138 cm     34 pulsuri
sfert de tura        69 cm     17 pulsuri
```

Acum viteza nu mai contează, și nici bateria.

### Iar inerția

Cu puterea 100, Dusty mai merge din inerție puțin peste un puls după ce oprești curentul. La o
întoarcere, un puls înseamnă 5 grade. Așa că, dacă aștepți toate cele 17, se rotește prea
mult. Așteaptă 15 sau 16 și lasă inerția să facă restul, sau rotește-l mai încet.

De unde știi care e numărul bun? Lasă-l pe Dusty să-ți spună. Numără mai departe după
oprire, așteaptă până stă pe loc și afișează numărul:

```cpp run motors wheelCounters
volatile int pulsuri = 0;

void numara() {
  pulsuri++;
}

void setup() {
  Serial.begin(9600);
  attachInterrupt(digitalPinToInterrupt(2), numara, RISING);
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }

  digitalWrite(7, HIGH);      // jumatate de tura la stanga
  analogWrite(5, 100);
  analogWrite(6, 100);
  while (pulsuri < 34) {
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
  Serial.print("Oprit la ");
  Serial.println(pulsuri);
  delay(1000);
  Serial.print("Rotit de fapt ");
  Serial.println(pulsuri);
}

void loop() {
}
```

---

## Misiune: Litera U

Fă-l pe Dusty să meargă în forma unui U culcat pe o parte:

1. un metru înainte
2. un sfert de tură la dreapta
3. un metru înainte
4. un sfert de tură la dreapta

Oprește-te o clipă după fiecare pas. Folosește roțile pentru toate, nu ceasul.

**Rezultat așteptat**

Dusty ajunge la un metru în față și un metru la dreapta față de locul de pornire și privește
înapoi.

```found-in
E ieftin să măsori o întoarcere după roți, și multe mașini fac asta.
- robot: Un robot aspirator își află unghiul din diferența dintre cele două roți ale lui.
- tractor: Un tractor fără șofer compară în curbă roțile din ambele părți.
- forklift: Un stivuitor care merge singur se întoarce după roți când nu vede niciun marcaj.
```
