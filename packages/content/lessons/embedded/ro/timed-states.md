```message
Ines: Când parchez prost, fac trei lucruri. Dau puțin înapoi, întorc volanul, încerc din nou. Dusty îl face doar pe al treilea.
```

În lecția trecută, fiecare stare se termina pentru că se întâmpla ceva: o apăsare, o stâncă.
Dar „dă puțin înapoi” nu are un astfel de semn. Pur și simplu se termină după o vreme. Așa
că starea aceasta trebuie să știe **când a început**.

Ai deja tot ce-ți trebuie. Un ceas și scăderea aceea mică: acum minus atunci.

### Ține minte când ai intrat

De fiecare dată când Dusty intră într-o stare nouă, notează ora. În interiorul stării,
întreabă de cât timp ești acolo:

```cpp run led
#define LED 13

enum Stare { SCURT, LUNG };
Stare stare = SCURT;
unsigned long dela = 0;

void treci(Stare urmatoarea) {
  stare = urmatoarea;
  dela = millis();
}

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  unsigned long aici = millis() - dela;

  switch (stare) {
    case SCURT:
      digitalWrite(LED, HIGH);
      if (aici >= 200) treci(LUNG);
      break;

    case LUNG:
      digitalWrite(LED, LOW);
      if (aici >= 1500) treci(SCURT);
      break;
  }
}
```

Uită-te la funcția `treci`. Face două lucruri care merg mereu împreună: schimbă starea și
pornește cronometrul. Dacă le scrii separat, într-o zi îl vei uita pe al doilea, iar o stare
se va termina înainte să înceapă. Cu `treci` nu ai cum să uiți.

De ce nu pur și simplu `delay(1500)`? Pentru că aici `loop()` se învârte în continuare. Poți
să clipești, să asculți butonul și să cauți stânci, în orice stare. Cu `delay` n-ai putea.

### O stare în plus față de cât crezi

Când plănuiești o mișcare, pune la socoteală și pauzele. Dusty merge înainte, iar tu îi spui
să dea înapoi. Roțile ar trebui să se învârtă invers dintr-o clipă în alta. Știi că asta le
face rău. Dar ai nevoie de o stare separată pentru așa ceva? Uită-te la desenul tău și
hotărăște. O stare scurtă numită `SE_OPRESTE` te costă trei rânduri.

---

## Misiune: Dă înapoi și întoarce

Fă-l pe Dusty să meargă singur într-un loc cu stânci:

1. **merge**: înainte cu puterea 150, până când o stâncă e mai aproape de **35 de
   centimetri**
2. **dă înapoi**: înapoi cu puterea 150, timp de **o secundă**. LED-ul e aprins, ca la
   camion.
3. **se rotește**: pe loc spre dreapta, cu puterea 100, timp de **1957 de milisecunde**.
   Asta înseamnă un sfert de tură. LED-ul e stins din nou.
4. și apoi înapoi la mers

**Rezultat așteptat**

Dusty merge până la o stâncă, dă înapoi cu lumina aprinsă, se întoarce la dreapta și merge
mai departe.

```found-in
Multe mașini trec printr-o listă de stări, fiecare cu timpul ei.
- lamp: Galbenul de la semafor ține cam trei secunde, orice ar face mașinile.
- robot: Când un robot aspirator atinge un perete, dă înapoi, se întoarce și merge mai departe.
- washing-machine: Stoarce zece minute, apoi treci la pasul următor.
```
