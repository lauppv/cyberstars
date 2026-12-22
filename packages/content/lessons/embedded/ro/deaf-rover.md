```message
Omar: Butonul ăsta e pentru urgențe. Îl apăs, iar Dusty trebuie să se oprească imediat și să răspundă. Azi l-am apăsat de zece ori. A răspuns de patru ori. O dată a mers mai departe, direct într-o stâncă.
Ines: Și butonul e nou! L-am schimbat ieri.
```

Un buton care merge doar uneori e mai rău decât unul care nu merge deloc. Cu unul stricat
măcar știi cum stai.

Nu ghici. Caută o regulă. Apasă butonul și uită-te la placă în același timp. Când te aude
Dusty și când nu? Fă asta de cel puțin zece ori. Mai e ceva pe placă ce îți spune răspunsul
înainte să apeși.

### Cine ține tura în loc?

Programul acesta a fost scris cu ceasul, aproape peste tot. Sunt două treburi, fiecare cu
`if`-ul ei. Știi singura regulă pentru asta: nimeni n-are voie să țină tura în loc.

Cum îl găsești pe cel care o face? Citește `loop()` de sus până jos cu un creion în mână și
scrie lângă fiecare rând cât durează. Cele mai multe rânduri durează câteva milionimi de
secundă. Unul dintre ele, nu.

Așteptarea se ascunde în mai multe locuri decât în `delay`:

- `delay(...)`, bineînțeles
- un `while` care așteaptă ceva, de exemplu să fie lăsat un buton
- `pulseIn`, când nu vine niciun ecou
- mult text pe o linie serială lentă

### O treabă făcută pe jumătate

Treaba pe care o cauți face prea multe dintr-odată: face ceva, așteaptă, apoi face opusul.
Cu ceasul, o treabă face doar **pasul următor** și se întoarce mai târziu pentru cel de
după. Iată o lampă care face asta. De fiecare dată când îi vine momentul, întreabă cum e
acum și trece în starea opusă:

```cpp run led
#define LED 13

unsigned long ultima = 0;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  if (millis() - ultima >= 150) {
    ultima = millis();
    digitalWrite(LED, !digitalRead(LED));
  }
}
```

Poți citi un pin pe care scrii chiar tu. `digitalRead(LED)` îți spune dacă lumina e aprinsă.
Așa scapi de o variabilă.

---

## Misiune: Auzi fiecare apăsare

Iată programul. Dusty pornește cu `mergi(150, 150)`. LED-ul ar trebui să stea o secundă
aprins și o secundă stins. Și fiecare apăsare a butonului, chiar și una foarte scurtă,
trebuie să oprească roțile și să primească răspunsul `Te aud`. Repară-l.

**Rezultat așteptat**

Lumina clipește ca înainte. La prima apăsare, Dusty se oprește imediat, înainte de stâncă,
și răspunde la fiecare apăsare.

```found-in
Unele butoane trebuie să meargă în orice clipă, orice ar face mașinăria.
- factory: Butonul mare și roșu de pe o mașină din fabrică trebuie să o oprească în orice clipă.
- train: Frâna de urgență a unui tren merge chiar dacă toate calculatoarele sunt ocupate.
- bus: Când apeși „stop”, autobuzul trebuie să audă, chiar și în timp ce se închid ușile.
```
